import type { Resume } from '../types'

export type ValidationIssue = {
  field: 'name' | 'title' | 'email'
  message: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateResume(resume: Resume): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  if (!resume.name.trim()) issues.push({ field: 'name', message: 'Informe seu nome completo.' })
  if (!resume.title.trim()) issues.push({ field: 'title', message: 'Informe o cargo ou a área desejada.' })
  if (resume.email.trim() && !EMAIL_PATTERN.test(resume.email.trim())) {
    issues.push({ field: 'email', message: 'Informe um endereço de e-mail válido.' })
  }
  return issues
}
