export type Experience = { role: string; company: string; period: string; description: string }
export type Education = { course: string; institution: string; period: string }
export type Project = { name: string; link: string; description: string }
export type Resume = {
  name: string
  title: string
  email: string
  phone: string
  city: string
  linkedin: string
  github: string
  portfolio: string
  otherLinks: string
  summary: string
  experiences: Experience[]
  education: Education[]
  projects: Project[]
  skills: string
  languages: string
  certifications: string
  additional: string
}
export const emptyResume: Resume = {
  name: '', title: '', email: '', phone: '', city: '',
  linkedin: '', github: '', portfolio: '', otherLinks: '',
  summary: '',
  experiences: [{ role: '', company: '', period: '', description: '' }],
  education: [{ course: '', institution: '', period: '' }],
  projects: [],
  skills: '', languages: '', certifications: '', additional: ''
}
