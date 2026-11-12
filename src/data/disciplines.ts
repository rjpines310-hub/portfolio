export interface Discipline {
  title: string
  summary: string
  /** what it does for the client's bottom line */
  outcome: string
  tech: string[]
  details: { title: string, text: string }[]
}

// The in-depth services shown on the website (the book keeps the short list in skills.ts)
export const disciplines: Discipline[] = [
  {
    title: 'Full-Stack Web Development',
    summary: 'End-to-end web applications: a React or Next.js frontend, a Node.js or Laravel backend, and SQL or NoSQL data behind it.',
    outcome: 'Take orders and payments online, 24/7.',
    tech: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Laravel', 'PostgreSQL'],
    details: [
      { title: 'Backend & APIs', text: 'Node.js, Express and Laravel services, REST APIs, authentication, admin dashboards and file handling.' },
      { title: 'Frontend', text: 'React, Next.js and TypeScript interfaces that stay fast and maintainable as the feature set grows.' },
      { title: 'Data', text: 'PostgreSQL and MySQL schema design with Prisma, plus MongoDB or Firebase where they fit better.' },
      { title: 'Integration', text: 'Third-party APIs, payment and email providers, and real-time features with Socket.IO.' },
    ],
  },
  {
    title: 'Mobile Apps',
    summary: 'Cross-platform apps for iOS and Android from one React Native codebase, with the admin tools to run them.',
    outcome: 'Reordering takes a tap, not a trip.',
    tech: ['React Native', 'TypeScript', 'Node.js', 'Prisma'],
    details: [
      { title: 'Cross-platform', text: 'One TypeScript codebase that ships to both iOS and Android.' },
      { title: 'Commerce flows', text: 'Catalogs with variants, cart and checkout, order tracking and customer messaging.' },
      { title: 'Admin & POS', text: 'Back-office dashboards, inventory and point-of-sale for walk-in customers.' },
      { title: 'Shared backend', text: 'The same API serves the app, the website and the admin panel.' },
    ],
  },
  {
    title: 'Business Systems & Automation',
    summary: 'Software that takes repetitive work off a team: management systems, live dashboards in place of spreadsheets, and scheduled jobs.',
    outcome: 'Less manual work, fewer costly mistakes.',
    tech: ['Dashboards', 'RBAC', 'Reports', 'Scheduling'],
    details: [
      { title: 'Management systems', text: 'Attendance, inventory, bookings and HR, built around how your team actually works.' },
      { title: 'Internal dashboards', text: 'Live views of attendance, orders or jobs, in place of manual logs and spreadsheets.' },
      { title: 'Workflow automation', text: 'Reminders, reports and notifications that run on a schedule or a trigger.' },
      { title: 'Roles & permissions', text: 'Each user sees and does only what their role allows.' },
    ],
  },
  {
    title: 'Security, Deployment & Support',
    summary: 'Backed by a cybersecurity degree: systems that are secure by design, deployed properly and kept healthy after launch.',
    outcome: 'Protects revenue from downtime and fraud.',
    tech: ['OWASP', 'Docker', 'Vercel', 'GitHub Actions', 'Linux'],
    details: [
      { title: 'Secure by design', text: 'Input validation, encryption, safe authentication and OWASP basics from day one.' },
      { title: 'Deployment', text: 'Vercel, Render, Railway or Hostinger, with Docker, Nginx and CI/CD where needed.' },
      { title: 'Performance', text: 'Fast pages and lean queries, measured before and after changes.' },
      { title: 'Maintenance', text: 'Bug fixes, updates and ongoing technical support once you are live.' },
    ],
  },
]
