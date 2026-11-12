import type { SkillGroup, Service } from '../types'

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend Development', icon: 'layout',
    description: 'Responsive, interactive, professional websites and web apps.',
    featured: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'React Native', 'Framer Motion'],
  },
  {
    title: 'Backend Development', icon: 'server',
    description: 'APIs, business logic, authentication, and server-side features.',
    featured: ['Node.js', 'REST APIs'],
    items: ['Node.js', 'Express.js', 'PHP', 'Laravel', 'Python', 'FastAPI', 'REST APIs', 'JWT & OAuth 2.0', 'Socket.IO'],
  },
  {
    title: 'Databases', icon: 'database',
    description: 'Designing, querying, and maintaining reliable application data.',
    featured: ['PostgreSQL', 'Prisma'],
    items: ['PostgreSQL', 'MySQL', 'Prisma', 'MongoDB', 'Firebase', 'Database Design'],
  },
  {
    title: 'Tools & Technologies', icon: 'wrench',
    description: 'How I build, collaborate, deploy, and maintain client projects.',
    featured: ['Git & GitHub', 'Docker'],
    items: ['Git & GitHub', 'Docker', 'Vercel', 'Figma', 'Postman', 'GitHub Actions', 'Linux', 'AI-assisted Dev'],
  },
  {
    title: 'Additional Competencies', icon: 'shield',
    description: 'Strengths I bring beyond the code.',
    featured: ['Cybersecurity'],
    items: ['Cybersecurity', 'Role-Based Access Control', 'System Deployment', 'Business Process Automation'],
  },
]

export const services: Service[] = [
  { title:'Custom Website Development', description:'Responsive business websites tailored to each brand, business goal, and customer base.', icon:'globe' },
  { title:'Full-Stack Application Development', description:'Complete web applications with frontend interfaces, backend APIs, databases, and authentication.', icon:'layers' },
  { title:'E-Commerce Development', description:'Online stores with product catalogs, checkout, inventory, order management, and administration.', icon:'shopping-cart' },
  { title:'Business Management Systems', description:'Custom systems for attendance, employee management, reporting, scheduling, and workflow automation.', icon:'briefcase' },
  { title:'Mobile Application Development', description:'Cross-platform mobile applications using React Native and TypeScript.', icon:'smartphone' },
  { title:'System Maintenance & Deployment', description:'Application deployment, bug fixes, performance improvements, and ongoing technical support.', icon:'settings' },
]