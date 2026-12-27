// Validate pt-BR packs against English: same keys, no Chinese leftovers, default locale.
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')
const frontend = path.join(root, 'core/core-frontend')
const tsPaths = [frontend, ...(process.env.NODE_PATH || '').split(path.delimiter).filter(Boolean)]
const ts = require(require.resolve('typescript', { paths: tsPaths }))
const issues = []

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8')
}

function literals(file) {
  const source = ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, true)
  if (source.parseDiagnostics.length) {
    issues.push(file + ' erro de sintaxe')
    return new Map()
  }
  const result = new Map()
  const imports = new Map()
  for (const stmt of source.statements) {
    if (ts.isImportDeclaration(stmt) && stmt.importClause?.name && ts.isStringLiteral(stmt.moduleSpecifier)) {
      imports.set(stmt.importClause.name.text, stmt.moduleSpecifier.text)
    }
  }
  const visit = (node, key) => {
    if (ts.isStringLiteralLike(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      if (result.has(key)) issues.push(file + ' chave duplicada ' + key)
      result.set(key, node.text)
      return
    }
    if (ts.isTemplateExpression(node)) {
      const text = node.getText()
      if (result.has(key)) issues.push(file + ' chave duplicada ' + key)
      result.set(key, text)
      return
    }
    if (ts.isIdentifier(node) && imports.has(node.text)) {
      const specifier = imports.get(node.text)
      const target = path.join(path.dirname(file), specifier.endsWith('.ts') ? specifier : specifier + '.ts')
      for (const [child, value] of literals(target)) {
        result.set(key ? key + '.' + child : child, value)
      }
      return
    }
    if (!ts.isObjectLiteralExpression(node)) return
    for (const p of node.properties) {
      if (!ts.isPropertyAssignment(p)) continue
      const name = p.name.text ?? p.name.getText()
      visit(p.initializer, key ? key + '.' + name : name)
    }
  }
  for (const stmt of source.statements) {
    if (ts.isExportAssignment(stmt)) visit(stmt.expression, '')
  }
  return result
}

function compare(enFile, ptFile) {
  if (!fs.existsSync(path.join(root, ptFile))) {
    issues.push('arquivo ausente: ' + ptFile)
    return
  }
  const en = literals(enFile)
  const pt = literals(ptFile)
  for (const key of en.keys()) {
    if (!pt.has(key)) issues.push(ptFile + ' falta a chave ' + key)
  }
  for (const [key, value] of pt) {
    if (/[\u4e00-\u9fff]/.test(value)) issues.push(ptFile + ' ainda contém chinês em ' + key)
  }
}

compare('core/core-frontend/src/locales/en.ts', 'core/core-frontend/src/locales/pt-BR.ts')
compare(
  'core/core-frontend/src/locales/authoring/en.ts',
  'core/core-frontend/src/locales/authoring/pt-BR.ts'
)

if (!read('core/core-frontend/src/utils/locale.ts').includes("DEFAULT_LOCALE = 'pt-BR'")) {
  issues.push('DEFAULT_LOCALE precisa ser pt-BR')
}
if (!fs.existsSync(path.join(root, 'core/core-backend/src/main/resources/i18n/core_pt_BR.properties'))) {
  issues.push('core_pt_BR.properties ausente')
}
if (!fs.existsSync(path.join(root, 'README_pt-BR.md'))) issues.push('README_pt-BR.md ausente')
if (!read('README.md').includes('README_pt-BR.md')) {
  issues.push('README.md precisa apontar para README_pt-BR.md')
}
if (!read('LICENSE').includes('FIT2CLOUD')) {
  issues.push('LICENSE original da FIT2CLOUD precisa permanecer intacta')
}

console.log('pt-BR: ' + issues.length + ' problema(s)')
if (issues.length) {
  console.error(issues.slice(0, 50).join('\n'))
  if (issues.length > 50) console.error('... e mais ' + (issues.length - 50))
  process.exitCode = 1
}
