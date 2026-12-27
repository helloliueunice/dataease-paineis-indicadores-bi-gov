/** Number separators for chart/table display. Independent of Vue so unit tests can import it. */

export type NumberLocaleStyle = 'intl' | 'pt-BR'

export const usesBrazilianNumberFormat = (locale?: string | null): boolean => {
  if (!locale) return false
  const tag = locale.trim().replace(/_/g, '-').toLowerCase()
  return tag === 'pt' || tag === 'pt-br' || tag === 'pt-pt' || tag.startsWith('pt-')
}

export const resolveNumberLocaleStyle = (
  locale?: string | null,
  override?: NumberLocaleStyle | string | null
): NumberLocaleStyle => {
  if (override === 'pt-BR' || override === 'br') return 'pt-BR'
  if (override === 'intl' || override === 'en' || override === 'zh-CN') return 'intl'
  return usesBrazilianNumberFormat(locale) ? 'pt-BR' : 'intl'
}

export const thousandSeparatorChar = (style: NumberLocaleStyle) => (style === 'pt-BR' ? '.' : ',')
export const decimalSeparatorChar = (style: NumberLocaleStyle) => (style === 'pt-BR' ? ',' : '.')

/** Apply thousand and decimal separators to a canonical JS number string (`1234.56`). */
export const applyNumberSeparators = (
  raw: string,
  thousandSeparator: boolean,
  style: NumberLocaleStyle
): string => {
  let str = raw + ''
  const negative = str.startsWith('-')
  if (negative) str = str.slice(1)
  const parts = str.split('.')
  if (thousandSeparator) {
    const thousandsReg = /(\d)(?=(\d{3})+$)/g
    parts[0] = parts[0].replace(thousandsReg, '$1' + thousandSeparatorChar(style))
  }
  const joined =
    parts.length > 1 ? parts[0] + decimalSeparatorChar(style) + parts.slice(1).join('') : parts[0]
  return (negative ? '-' : '') + joined
}

/** Strip display separators so a formatted value can be parsed back to a JS number. */
export const stripNumberSeparators = (formatted: string, style: NumberLocaleStyle): string => {
  if (style === 'pt-BR') {
    return formatted.replace(/\./g, '').replace(',', '.')
  }
  return formatted.replace(/,/g, '')
}
