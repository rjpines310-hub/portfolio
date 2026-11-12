export interface School {
  years: string
  school: string
  program: string
  detail?: string
}

export const education: School[] = [
  { years: '2022 – 2026', school: 'Universidad de Manila', program: 'Bachelor of Science in Information Technology', detail: 'Specialized in Cybersecurity' },
  { years: '2020 – 2022', school: "Philippine Women's University", program: 'Senior High School', detail: 'Information and Communications Technology (ICT) Strand' },
  { years: '2016 – 2020', school: 'Ignacio Villamor High School', program: 'Secondary Education' },
  { years: '2012 – 2016', school: 'Rafael Palma Elementary School', program: 'Primary Education' },
]
