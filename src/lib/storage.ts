import { emptyAcademic, emptyResume, type Resume } from '../types'

export const STORAGE_KEY = 'leonardo-cv-builder:v1'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
function asString(value: unknown): string {
  return typeof value === 'string' ? value : ''
}
export function normalizeResume(value: unknown): Resume {
  if (!isRecord(value)) return structuredClone(emptyResume)
  const experiences = Array.isArray(value.experiences) ? value.experiences.filter(isRecord).map(item => ({
    role: asString(item.role), company: asString(item.company), period: asString(item.period), description: asString(item.description)
  })) : structuredClone(emptyResume.experiences)
  const education = Array.isArray(value.education) ? value.education.filter(isRecord).map(item => ({
    course: asString(item.course), institution: asString(item.institution), period: asString(item.period)
  })) : structuredClone(emptyResume.education)
  const projects = Array.isArray(value.projects) ? value.projects.filter(isRecord).map(item => ({
    name: asString(item.name), link: asString(item.link), description: asString(item.description)
  })) : []
  const academicRaw = isRecord(value.academic) ? value.academic : {}
  const academic = Object.fromEntries(Object.keys(emptyAcademic).map(key => [key, asString(academicRaw[key])])) as typeof emptyAcademic
  return {
    academic,
    name: asString(value.name), title: asString(value.title), email: asString(value.email),
    phone: asString(value.phone), city: asString(value.city), linkedin: asString(value.linkedin),
    github: asString(value.github), portfolio: asString(value.portfolio), otherLinks: asString(value.otherLinks),
    summary: asString(value.summary),
    experiences: experiences.length ? experiences : structuredClone(emptyResume.experiences),
    education: education.length ? education : structuredClone(emptyResume.education),
    projects, skills: asString(value.skills), languages: asString(value.languages),
    certifications: asString(value.certifications), additional: asString(value.additional)
  }
}
export function loadResume(storage: Pick<Storage, 'getItem'>): Resume {
  try {
    const saved = storage.getItem(STORAGE_KEY)
    return saved ? normalizeResume(JSON.parse(saved) as unknown) : structuredClone(emptyResume)
  } catch { return structuredClone(emptyResume) }
}
export function saveResume(storage: Pick<Storage, 'setItem'>, resume: Resume): boolean {
  try { storage.setItem(STORAGE_KEY, JSON.stringify(resume)); return true }
  catch { return false }
}
