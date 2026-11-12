export type ProjectCategory = 'Web App' | 'Mobile App' | 'Business Website' | 'E-Commerce' | 'Booking System' | 'Business Management System'

export interface Project {
  id: string
  title: string
  category: ProjectCategory
  filter: 'Projects' | 'Business Solutions'
  status: 'Completed' | 'Live Demo' | 'Concept'
  description: string
  features: string[]
  technologies: string[]
  image: string
  demoUrl?: string
  repoUrl?: string
}

export interface SkillGroup {
  title: string
  icon: string
  description?: string
  items: string[]
  /** headline skills, highlighted in the skills box */
  featured?: string[]
}

export interface Service {
  title: string
  description: string
  icon: string
}

export interface SocialLink {
  label: string
  url: string
  icon: string
}