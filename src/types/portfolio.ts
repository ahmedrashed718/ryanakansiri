export type CallToAction = {
  label: string
  href: string
  target?: '_blank' | '_self'
  download?: string
}

export type HeroContent = {
  eyebrow: string
  name: string
  role: string
  description: string
  primaryAction: CallToAction
  secondaryAction?: CallToAction
}

export type ExperienceItem = {
  role: string
  company: string
  period: string
  location?: string
  summary: string
  achievements?: string[]
}

export type SkillCategory = {
  title: string
  skills: string[]
}

export type ProjectItem = {
  name: string
  description: string
  link: string
  tags: string[]
  highlight?: string
}

export type EducationItem = {
  degree: string
  institution: string
  period: string
  description?: string
  achievements?: string[]
}

export type LanguageSkill = {
  name: string
  proficiency: string
}

export type CertificationItem = {
  id: string
  title: string
  issuer: string
  year: string
  imageUrl: string
  description?: string
}

export type ContactLink = {
  type: 'email' | 'phone' | 'linkedin' | 'github' | 'behance' | 'dribbble' | 'website' | 'custom'
  label: string
  href: string
}

export type ContactContent = {
  headline: string
  description: string
  email: string
  phone?: string
  address?: string
  links: ContactLink[]
}

export type PortfolioContent = {
  hero: HeroContent
  experience: ExperienceItem[]
  skills: SkillCategory[]
  projects: ProjectItem[]
  education: EducationItem[]
  languages: LanguageSkill[]
  certifications: CertificationItem[]
  contact: ContactContent
}


