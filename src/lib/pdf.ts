import { jsPDF } from 'jspdf'
import type { Resume } from '../types'
export function exportResume(data: Resume) {
  const pdf = new jsPDF({ unit: 'mm', format: 'a4' })
  const left = 18, width = 174
  let y = 22
  const line = (text: string, size = 10, bold = false) => {
    pdf.setFont('helvetica', bold ? 'bold' : 'normal'); pdf.setFontSize(size)
    const rows = pdf.splitTextToSize(text, width)
    if (y + rows.length * (size * .45) > 280) { pdf.addPage(); y = 20 }
    pdf.text(rows, left, y); y += rows.length * (size * .45) + 3
  }
  line(data.name || 'Seu nome', 22, true)
  line(data.title || 'Área profissional', 12, true)
  line([data.email, data.phone, data.city, data.linkedin].filter(Boolean).join('  |  '), 9)
  const section = (label: string) => { y += 3; pdf.setDrawColor(205, 213, 225); pdf.line(left, y, 192, y); y += 7; line(label.toUpperCase(), 11, true) }
  if (data.summary) { section('Resumo profissional'); line(data.summary) }
  if (data.experiences.some(x => x.role || x.company)) {
    section('Experiência profissional')
    data.experiences.forEach(x => { line([x.role, x.company, x.period].filter(Boolean).join(' — '), 10, true); if (x.description) line(x.description) })
  }
  if (data.education.some(x => x.course || x.institution)) {
    section('Formação acadêmica')
    data.education.forEach(x => line([x.course, x.institution, x.period].filter(Boolean).join(' — ')))
  }
  if (data.skills) { section('Competências'); line(data.skills) }
  if (data.languages) { section('Idiomas'); line(data.languages) }
  pdf.save(`curriculo-${(data.name || 'profissional').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.pdf`)
}