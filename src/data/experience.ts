export interface Highlight {
  /** project id from data/projects, so the entry can open its details */
  projectId: string
  title: string
  summary: string
}

export interface Job {
  company: string
  role: string
  tag: string
  highlights?: Highlight[]
  points: string[]
}

export const experience: Job[] = [
  {
    company: 'Freelance & Software Development Projects',
    role: 'Full-Stack Developer — Independent Projects & Client Solutions',
    tag: 'Development',
    highlights: [
      { projectId: 'ojt', title: 'OJT Management System', summary: 'Internship management platform with geofenced attendance, task monitoring, document management, and role-based dashboards.' },
      { projectId: 'attendance', title: 'Face Recognition Attendance System', summary: 'Employee attendance platform integrating facial recognition, attendance tracking, and administrative management.' },
      { projectId: 'case-reporting', title: 'VAWC Case Reporting System', summary: 'Case management platform with role-based access, geospatial visualization, and reporting features.' },
      { projectId: 'cosmetic', title: 'Cosmetic E-Commerce Application', summary: 'E-commerce solution with product management, cart, checkout, inventory management, and an admin dashboard.' },
    ],
    points: [
      'Designed responsive interfaces, implemented backend functionality, and integrated relational databases.',
      'Applied authentication, authorization, database design, and software testing practices across projects.',
    ],
  },
  {
    company: 'Startek Philippines Inc.',
    role: 'Workforce Management — Real-Time Analyst / Supervisor',
    tag: 'Operations',
    points: [
      'Monitored real-time workforce performance, staffing levels, and service level metrics.',
      'Analyzed schedule adherence, attendance, and agent productivity.',
      'Developed Excel-based operational reports and workforce tracking tools.',
      'Coordinated with Operations and Team Leaders to resolve staffing and performance issues.',
      'Supported team leadership, performance monitoring, and operational decision-making.',
    ],
  },
]
