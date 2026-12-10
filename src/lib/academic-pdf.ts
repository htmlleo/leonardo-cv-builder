import { jsPDF } from 'jspdf'
import type { Resume } from '../types'

const labels: Record<keyof Resume['academic'], string> = {
  birthDate: 'Data de nascimento', nationality: 'Nacionalidade', address: 'Endereço / atuação profissional',
  orcid: 'ORCID', lattes: 'Currículo Lattes oficial', academicSummary: 'Resumo acadêmico',
  academicEducation: 'Formação acadêmica / titulação', academicPositions: 'Atuação profissional',
  researchLines: 'Áreas e linhas de pesquisa', researchProjects: 'Projetos de pesquisa e extensão',
  publications: 'Artigos publicados', booksChapters: 'Livros e capítulos', presentations: 'Trabalhos e apresentações',
  events: 'Eventos', technicalProduction: 'Produção técnica', orientations: 'Orientações e supervisões',
  committees: 'Bancas e atividades editoriais', awards: 'Prêmios e títulos', academicLanguages: 'Idiomas',
  academicSkills: 'Competências e áreas de domínio', otherAcademic: 'Outras informações'
}
export function exportAcademicResume(data: Resume): void {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true })
  const left = 18, width = 174, bottom = 278
  let y = 20
  const ensure = (height: number) => { if (y + height > bottom) { pdf.addPage(); y = 19 } }
  const textBlock = (value: string, size = 9.5) => {
    const clean = value.trim()
    if (!clean) return
    pdf.setFontSize(size)
    const lines = pdf.splitTextToSize(clean, width) as string[]
    const lineHeight = size * 0.48
    for (const line of lines) { ensure(lineHeight + 1); pdf.setFont('helvetica', 'normal'); pdf.setTextColor(65, 78, 96); pdf.text(line, left, y); y += lineHeight }
    y += 2
  }
  pdf.setFillColor(38, 87, 139); pdf.rect(0, 0, 210, 5, 'F')
  pdf.setFont('helvetica', 'bold'); pdf.setFontSize(21); pdf.setTextColor(25, 38, 56)
  const name = pdf.splitTextToSize(data.name.trim() || 'Nome do pesquisador', width) as string[]
  for (const line of name) { ensure(12); pdf.text(line, left, y); y += 11 }
  pdf.setFont('helvetica', 'bold'); pdf.setFontSize(11); pdf.setTextColor(38, 87, 139)
  if (data.title.trim()) { ensure(8); pdf.text(data.title.trim(), left, y); y += 7 }
  textBlock([data.email, data.phone, data.city].filter(Boolean).join('  |  '), 8.5)
  y += 2
  for (const key of Object.keys(labels) as (keyof Resume['academic'])[]) {
    const value = data.academic[key]?.trim()
    if (!value) continue
    ensure(13)
    pdf.setDrawColor(218, 226, 235); pdf.line(left, y, 192, y); y += 6
    pdf.setFont('helvetica', 'bold'); pdf.setFontSize(9.5); pdf.setTextColor(38, 87, 139)
    pdf.text(labels[key].toLocaleUpperCase('pt-BR'), left, y); y += 6
    textBlock(value, 9)
  }
  const total = pdf.getNumberOfPages()
  for (let page = 1; page <= total; page++) {
    pdf.setPage(page); pdf.setDrawColor(218, 226, 235); pdf.line(left, 285, 192, 285)
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(8); pdf.setTextColor(135, 146, 160)
    pdf.text('Currículo acadêmico — modelo independente, não oficial do CNPq', left, 290)
    pdf.text(`Página ${page} de ${total}`, 192, 290, { align: 'right' })
  }
  const slug = (data.name || 'pesquisador').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'pesquisador'
  pdf.save(`curriculo-academico-${slug}.pdf`)
}
