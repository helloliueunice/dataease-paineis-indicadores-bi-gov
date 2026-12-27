// Validate pt-BR packs against English: same keys, no Chinese leftovers, default locale.
// Uses a small static parser so CI does not need a separate TypeScript install.
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')
const issues = []

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8')
}

function skipString(source, i) {
  const quote = source[i]
  i += 1
  while (i < source.length) {
    if (source[i] === '\\') {
      i += 2
      continue
    }
    if (source[i] === quote) return i + 1
    i += 1
  }
  return i
}

function skipComment(source, i) {
  if (source[i] === '/' && source[i + 1] === '/') {
    const nl = source.indexOf('\n', i)
    return nl < 0 ? source.length : nl
  }
  if (source[i] === '/' && source[i + 1] === '*') {
    const end = source.indexOf('*/', i + 2)
    return end < 0 ? source.length : end + 2
  }
  return i
}

function parseObject(source, start, prefix, out, file) {
  let i = start
  while (i < source.length) {
    const skipped = skipComment(source, i)
    if (skipped !== i) {
      i = skipped
      continue
    }
    const ch = source[i]
    if (ch === '}') return i + 1
    if (/\s|,/.test(ch)) {
      i += 1
      continue
    }
    let key = ''
    if (ch === "'" || ch === '"') {
      const end = skipString(source, i)
      key = source.slice(i + 1, end - 1)
      i = end
    } else {
      const match = source.slice(i).match(/^[A-Za-z0-9_]+/)
      if (!match) {
        i += 1
        continue
      }
      key = match[0]
      i += key.length
    }
    while (i < source.length && /\s/.test(source[i])) i += 1
    if (source[i] !== ':') continue
    i += 1
    while (i < source.length && /\s/.test(source[i])) i += 1
    const full = prefix ? prefix + '.' + key : key
    if (source[i] === '{') {
      i = parseObject(source, i + 1, full, out, file)
      continue
    }
    if (source[i] === "'" || source[i] === '"' || source[i] === '`') {
      const end = skipString(source, i)
      const value = source.slice(i + 1, end - 1)
      if (out.has(full)) issues.push(file + ' chave duplicada ' + full)
      out.set(full, value)
      i = end
      continue
    }
    // Skip non-literal values such as imported identifiers.
    while (i < source.length && source[i] !== ',' && source[i] !== '}') i += 1
  }
  return i
}

function literals(file) {
  const source = read(file)
  const out = new Map()
  const exportIdx = source.indexOf('export default')
  const brace = source.indexOf('{', exportIdx >= 0 ? exportIdx : 0)
  if (brace < 0) {
    issues.push(file + ' não contém objeto de idioma')
    return out
  }
  parseObject(source, brace + 1, '', out, file)
  const importMatch = source.match(/import\s+\w+\s+from\s+'(\.\/[^']+)'/)
  if (importMatch) {
    const rel = importMatch[1].endsWith('.ts') ? importMatch[1] : importMatch[1] + '.ts'
    const child = path.posix.join(path.posix.dirname(file), rel)
    for (const [key, value] of literals(child)) {
      out.set('ai_authoring.' + key, value)
    }
  }
  return out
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
