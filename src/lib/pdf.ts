import { jsPDF } from 'jspdf'
import type { Resume } from '../types'

const PAGE_WIDTH = 210
const LEFT = 19
const RIGHT = 19
const CONTENT_WIDTH = PAGE_WIDTH - LEFT - RIGHT
const BOTTOM = 278
const COLORS = {
  ink: [25, 38, 56] as [number, number, number],
  muted: [82, 98, 119] as [number, number, number],
  accent: [38, 87, 139] as [number, number, number],
  rule: [218, 226, 235] as [number, number, number],
}
const clean = (value: string) => value.replace(/\r\n?/g, '\n').trim()

export function exportResume(data: Resume): void {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true })
  let y = 22
  const addPageIfNeeded = (height: number) => {
    if (y + height <= BOTTOM) return
    pdf.addPage()
    y = 20
  }
  const linesFor = (value: string, size: number, width = CONTENT_WIDTH): string[] => {
    pdf.setFontSize(size)
    return pdf.splitTextToSize(clean(value), width) as string[]
  }
  const paragraph = (value: string, options: { size?: number; bold?: boolean; color?: [number, number, number]; gap?: number } = {}) => {
    if (!clean(value)) return
    const { size = 10, bold = false, color = COLORS.muted, gap = 2.5 } = options
    const lines = linesFor(value, size)
    const lineHeight = size * 0.5
    addPageIfNeeded(lines.length * lineHeight + gap)
    pdf.setFont('helvetica', bold ? 'bold' : 'normal')
    pdf.setFontSize(size)
    pdf.setTextColor(...color)
    for (const line of lines) {
      pdf.text(line, LEFT, y)
      y += lineHeight
    }
    y += gap
  }
  const section = (label: string) => {
    addPageIfNeeded(15)
    y += 3
    pdf.setDrawColor(...COLORS.rule)
    pdf.setLineWidth(0.35)
    pdf.line(LEFT, y, PAGE_WIDTH - RIGHT, y)
    y += 7
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(9.5)
    pdf.setTextColor(...COLORS.accent)
    pdf.text(label.toLocaleUpperCase('pt-BR'), LEFT, y)
    y += 6
  }
  const listBlock = (heading: string, detail: string, body: string) => {
    if (heading) paragraph(heading, { size: 10.5, bold: true, color: COLORS.ink, gap: 1.2 })
    if (detail) paragraph(detail, { size: 8.8, color: COLORS.accent, gap: 1.2 })
    if (body) paragraph(body, { size: 9.5, gap: 3.5 })
  }

  pdf.setFillColor(...COLORS.accent)
  pdf.rect(0, 0, PAGE_WIDTH, 5, 'F')
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(24)
  pdf.setTextColor(...COLORS.ink)
  const nameLines = linesFor(data.name || 'Nome profissional', 24)
  nameLines.forEach((line, index) => {
    if (index > 0) y += 12
    pdf.text(line, LEFT, y)
  })
  y += 8
  paragraph(data.title, { size: 12, bold: true, color: COLORS.accent, gap: 3 })
  const contacts = [data.email, data.phone, data.city].map(clean).filter(Boolean)
  if (contacts.length) paragraph(contacts.join('   •   '), { size: 9, gap: 1.5 })
  const links = [data.linkedin, data.github, data.portfolio, data.otherLinks].map(clean).filter(Boolean)
  if (links.length) paragraph(links.join('   •   '), { size: 8.3, color: COLORS.accent, gap: 4 })
  pdf.setDrawColor(...COLORS.accent)
  pdf.setLineWidth(0.8)
  pdf.line(LEFT, y, PAGE_WIDTH - RIGHT, y)
  y += 4

  if (clean(data.summary)) { section('Perfil profissional'); paragraph(data.summary, { size: 10, gap: 2 }) }
  const experiences = data.experiences.filter(item => [item.role, item.company, item.period, item.description].some(value => clean(value)))
  if (experiences.length) {
    section('Experiência profissional')
    experiences.forEach(item => listBlock([clean(item.role), clean(item.company)].filter(Boolean).join('  |  '), item.period, item.description))
  }
  const education = data.education.filter(item => [item.course, item.institution, item.period].some(value => clean(value)))
  if (education.length) {
    section('Formação acadêmica')
    education.forEach(item => listBlock(clean(item.course), [clean(item.institution), clean(item.period)].filter(Boolean).join('  |  '), ''))
  }
  const projects = data.projects.filter(item => [item.name, item.link, item.description].some(value => clean(value)))
  if (projects.length) {
    section('Projetos')
    projects.forEach(item => listBlock(clean(item.name), clean(item.link), clean(item.description)))
  }
  if (clean(data.skills)) { section('Competências'); paragraph(data.skills, { size: 9.8 }) }
  if (clean(data.languages)) { section('Idiomas'); paragraph(data.languages, { size: 9.8 }) }
  if (clean(data.certifications)) { section('Cursos e certificações'); paragraph(data.certifications, { size: 9.5 }) }
  if (clean(data.additional)) { section('Informações adicionais'); paragraph(data.additional, { size: 9.5 }) }

  const totalPages = pdf.getNumberOfPages()
  for (let current = 1; current <= totalPages; current += 1) {
    pdf.setPage(current)
    pdf.setDrawColor(...COLORS.rule)
    pdf.setLineWidth(0.25)
    pdf.line(LEFT, 285, PAGE_WIDTH - RIGHT, 285)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(8)
    pdf.setTextColor(135, 146, 160)
    pdf.text('Currículo profissional', LEFT, 290)
    pdf.text(`Página ${current} de ${totalPages}`, PAGE_WIDTH - RIGHT, 290, { align: 'right' })
  }
  const slug = clean(data.name || 'profissional').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'profissional'
  pdf.save(`curriculo-${slug}.pdf`)
}
