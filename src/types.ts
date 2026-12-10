export type Experience = { role: string; company: string; period: string; description: string }
export type Education = { course: string; institution: string; period: string }
export type Project = { name: string; link: string; description: string }
export type AcademicProfile = {
  birthDate: string; nationality: string; address: string; orcid: string; lattes: string;
  academicSummary: string; academicEducation: string; academicPositions: string; researchLines: string;
  researchProjects: string; publications: string; booksChapters: string; presentations: string;
  events: string; technicalProduction: string; orientations: string; committees: string;
  awards: string; academicLanguages: string; academicSkills: string; otherAcademic: string;
}
export const emptyAcademic: AcademicProfile = {
  birthDate: '', nationality: '', address: '', orcid: '', lattes: '', academicSummary: '',
  academicEducation: '', academicPositions: '', researchLines: '', researchProjects: '', publications: '',
  booksChapters: '', presentations: '', events: '', technicalProduction: '', orientations: '',
  committees: '', awards: '', academicLanguages: '', academicSkills: '', otherAcademic: ''
}
export type Resume = {
  academic: AcademicProfile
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
  academic: { ...emptyAcademic },
  name: '', title: '', email: '', phone: '', city: '',
  linkedin: '', github: '', portfolio: '', otherLinks: '',
  summary: '',
  experiences: [{ role: '', company: '', period: '', description: '' }],
  education: [{ course: '', institution: '', period: '' }],
  projects: [],
  skills: '', languages: '', certifications: '', additional: ''
}
