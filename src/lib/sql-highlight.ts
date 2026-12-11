/** Tiny SQL highlighter for the hero terminal. Escapes HTML first, then wraps keywords, strings and numbers. */
export function highlightSql(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/'[^']*'?/g, (m) => `<span class="str">${m}</span>`)
    .replace(/\b(SELECT|FROM|WHERE|JOIN|ON|GROUP BY|ORDER BY|DESC|ASC|LIMIT|AND|OR)\b/g, '<span class="kw">$1</span>')
    .replace(/\b(\d+)(?=;)/g, '<span class="num">$1</span>');
}
