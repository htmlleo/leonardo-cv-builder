const replacements: [RegExp, string][] = [
  [ /\\b experiências profissional \\b/gi, 'experiência profissional' ],
  [ /\\b a nível de \\b/gi, 'em' ],
  [ /\\b através de minhas habilidades \\b/gi, 'com minhas habilidades' ],
  [ /\\b conhecimentos em informática avançado \\b/gi, 'conhecimentos avançados em informática' ],
  [ /\\s{2,}/g, ' ' ]
]
export function reviewText(value: string) {
  let corrected = value.trim()
  for (const [pattern, replacement] of replacements) corrected = corrected.replace(pattern, replacement)
  if (corrected && !/[.!?]$/.test(corrected)) corrected += '.'
  return corrected
}
export function makeSuggestion(title: string, summary: string) {
  const area = title.trim() || 'sua área de atuação'
  if (!summary.trim()) return `Profissional com interesse em ${area}, perfil colaborativo e foco em aprendizado contínuo. Busco contribuir com organização, responsabilidade e dedicação para alcançar os objetivos da equipe.`
  return `${reviewText(summary)} Tenho interesse em aplicar essas competências em oportunidades de ${area}, contribuindo com comprometimento, colaboração e aprendizado contínuo.`
}