import { jsPDF } from 'jspdf'
import type { Resume } from '../types'

const PAGE_WIDTH = 210
const PAGE_HEIGHT = 297
const LEFT = 20
const RIGHT = 20
const CONTENT_WIDTH = PAGE_WIDTH - LEFT - RIGHT
const BOTTOM = 278
const COLORS = {
  ink: [25, 38, 56] as [number, number, number],
  muted: [93, 108, 127] as [number, number, number],
  accent: [40, 91, 145] as [number, number, number],
  rule: [218, 226, 235] as [number, number, number],
  pale: [239, 245, 251] as [number, number, number],
}

function clean(value: string): string {
  return value.replace(/\r\n?/g, '\n').trim()
}

export function exportResume(data: Resume): void {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true })
  let y = 20
  let page = 1

  const setText = (color: [number, number, number]) => pdf.setTextColor(...color)
  const addPageIfNeeded = (height: number) => {
    if (y + height <= BOTTOM) return
    pdf.addPage()
    page += 1
    y = 20
  }
  const wrapped = (value: string, size: number, width = CONTENT_WIDTH): string[] => {
    pdf.setFontSize(size)
    return pdf.splitTextToSize(clean(value), width) as string[]
  }
  const paragraph = (value: string, options: { size?: number; bold?: boolean; color?: [number, number, number]; gap?: number; indent?: number } = {}) => {
    const { size = 9.5, bold = false, color = COLORS.muted, gap = 2.2, indent = 0 } = options
    if (!clean(value)) return
    const lines = wrapped(value, size, CONTENT_WIDTH - indent)
    const lineHeight = size * 0.48
    for (const text of lines) {
      addPageIfNeeded(lineHeight + 0.4)
      pdf.setFont('helvetica', bold ? 'bold' : 'normal')
      pdf.setFontSize(size)
      setText(color)
      pdf.text(text, LEFT + indent, y)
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
    pdf.setFontSize(9)
    setText(COLORS.accent)
    pdf.text(label.toLocaleUpperCase('pt-BR'), LEFT, y)
    y += 6
  }
  const footer = () => {
    pdf.setDrawColor(...COLORS.rule)
    pdf.setLineWidth(0.25)
    pdf.line(LEFT, 285, PAGE_WIDTH - RIGHT, 285)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(7.5)
    setText([135, 146, 160])
    pdf.text('Currículo profissional', LEFT, 290)
    pdf.text(String(page), PAGE_WIDTH - RIGHT, 290, { align: 'right' })
  }

  // Cabeçalho editorial com faixa de destaque e hierarquia tipográfica.
  pdf.setFillColor(...COLORS.accent)
  pdf.rect(0, 0, PAGE_WIDTH, 5, 'F')
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(23)
  setText(COLORS.ink)
  const nameLines = wrapped(data.name || 'Nome profissional', 23, CONTENT_WIDTH)
  nameLines.forEach((line, index) => {
    if (index > 0) y += 11
    pdf.text(line, LEFT, y)
  })
  y += 8
  if (data.title) paragraph(data.title, { size: 11, bold: true, color: COLORS.accent, gap: 3 })

  const contacts = [data.email, data.phone, data.city, data.linkedin].map(clean).filter(Boolean)
  if (contacts.length) {
    const contactText = contacts.join('   |   ')
    paragraph(contactText, { size: 8.3, color: COLORS.muted, gap: 4 })
  }
  pdf.setDrawColor(...COLORS.accent)
  pdf.setLineWidth(0.8)
  pdf.line(LEFT, y, PAGE_WIDTH - RIGHT, y)
  y += 4

  if (clean(data.summary)) {
    section('Resumo profissional')
    paragraph(data.summary, { size: 9.5, gap: 2 })
  }

  const experiences = data.experiences.filter(item => [item.role, item.company, item.period, item.description].some(value => clean(value)))
  if (experiences.length) {
    section('Experiência profissional')
    experiences.forEach((item, index) => {
      const heading = [clean(item.role), clean(item.company)].filter(Boolean).join('  |  ')
      if (heading) paragraph(heading, { size: 10, bold: true, color: COLORS.ink, gap: 1 })
      if (clean(item.period)) paragraph(item.period, { size: 8.2, color: COLORS.accent, gap: 1 })
      if (clean(item.description)) paragraph(item.description, { size: 9, gap: 3 })
      if (index < experiences.length - 1) y += 1
    })
  }

  const education = data.education.filter(item => [item.course, item.institution, item.period].some(value => clean(value)))
  if (education.length) {
    section('Formação acadêmica')
    education.forEach(item => {
      paragraph(clean(item.course), { size: 9.8, bold: true, color: COLORS.ink, gap: 1 })
      const details = [clean(item.institution), clean(item.period)].filter(Boolean).join('  |  ')
      if (details) paragraph(details, { size: 8.8, gap: 3 })
    })
  }

  if (clean(data.skills)) {
    section('Competências')
    paragraph(data.skills, { size: 9.2, gap: 2 })
  }
  if (clean(data.languages)) {
    section('Idiomas')
    paragraph(data.languages, { size: 9.2, gap: 2 })
  }

  // Numeração e rodapé são aplicados depois da paginação final.
  const totalPages = pdf.getNumberOfPages()
  for (let current = 1; current <= totalPages; current += 1) {
    pdf.setPage(current)
    page = current
    footer()
  }

  const slug = clean(data.name || 'profissional')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'profissional'
  pdf.save(`curriculo-${slug}.pdf`)
}
