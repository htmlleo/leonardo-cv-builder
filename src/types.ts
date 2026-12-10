export type Experience = { role: string; company: string; period: string; description: string }
export type Education = { course: string; institution: string; period: string }
export type Resume = {
  name: string; title: string; email: string; phone: string; city: string; linkedin: string;
  summary: string; experiences: Experience[]; education: Education[]; skills: string; languages: string
}
export const emptyResume: Resume = {
  name: '', title: '', email: '', phone: '', city: '', linkedin: '', summary: '',
  experiences: [{ role: '', company: '', period: '', description: '' }],
  education: [{ course: '', institution: '', period: '' }], skills: '', languages: ''
}