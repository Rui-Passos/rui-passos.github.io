export interface ProjectLink {
  label: string
  url: string
}

export interface Project {
  id: string
  index: string
  title: string
  titleBreak?: boolean
  subtitle: string
  description: string
  highlights?: string[]
  highlightsLabel?: string
  tags: string[]
  githubUrl?: string
  liveUrl?: string
  links?: ProjectLink[]
  status: 'live' | 'in-progress' | 'open-source' | 'portfolio'
}

export const projects: Project[] = [
  {
    id: 'surfschool',
    index: '01',
    title: 'SurfSchool',
    subtitle: 'outsystems 11 · reactive web · in progress',
    description:
      'Lesson booking app for a fictional surf school, built to get back into OutSystems and practise the parts that matter in real projects: data modelling, server-side business rules, roles and integrations. The back-office is done; booking rules are being built and tested now. The app sits behind a login, so the code, the README and a dated progress log (with the mistakes and what I learned) are on GitHub.',
    highlightsLabel: 'How I built it',
    highlights: [
      '5 entities and 3 static entities (lesson types, instructors, students, sessions, bookings); Protect delete rules and IsActive flags instead of deleting records',
      'Business rules on the server, each failure raising a BusinessException with a clear message: no sessions in the past, capacity within the lesson type maximum, no deleting sessions that already have bookings',
      'Booking_Create checks, in order: session scheduled and in the future, student level, duplicate bookings and free places, then calculates the price and saves; if anything fails, the transaction rolls back',
      'Price calculation read from the database, never from the screen (child discount, board rental), tested with six cases',
      'Session list with combined filters, sorting and server-side pagination',
      'Next: roles (student, instructor, admin), REST integration with a surf forecast API, a daily timer, and splitting into Core / IS / UI modules',
    ],
    tags: ['OutSystems 11', 'Reactive Web', 'Data modelling', 'Server Actions', 'SQL'],
    githubUrl: 'https://github.com/Rui-Passos/surf-school-outsystems',
    status: 'in-progress',
  },
  {
    id: 'outsystems-training',
    index: '02',
    title: 'OutSystems training apps',
    subtitle: 'trusted school bootcamp · miles in the sky · 2024',
    description:
      'Apps I built during a 7-month OutSystems bootcamp at Trusted School and a 3-month OutSystems course at Miles in the Sky. Short demo videos below.',
    tags: ['OutSystems 11', 'Reactive Web'],
    links: [
      { label: 'Bootcamp demo 1', url: 'https://www.youtube.com/watch?v=rESrRW1C9Ho' },
      { label: 'Bootcamp demo 2', url: 'https://www.youtube.com/watch?v=9h4oAl1ujCI' },
      { label: 'Miles in the Sky demo 1', url: 'https://www.youtube.com/watch?v=it-9mxDdasg' },
      { label: 'Miles in the Sky demo 2', url: 'https://www.youtube.com/watch?v=OFPTXHVP_to' },
    ],
    status: 'portfolio',
  },
  {
    id: 'weneedgsus',
    index: '03',
    title: 'weneedgsus',
    subtitle: 'pet-sitter website · client project',
    description:
      'Website for a pet sitter, with booking requests, photo gallery and Instagram feed integration. I handled the visual design and the front-end, and moved the project from Lovable to Vercel. The client decided not to launch it, so it lives on as a demo.',
    tags: ['React', 'TypeScript', 'Supabase', 'Vercel'],
    liveUrl: 'https://weneedgsus.vercel.app',
    githubUrl: 'https://github.com/Rui-Passos/weneedgsus',
    status: 'live',
  },
  {
    id: 'mare',
    index: '04',
    title: 'Maré Surf School',
    subtitle: 'booking app · react version · paused',
    description:
      'The same surf school domain in a code-first stack. So far: Postgres schema on Supabase with constraints, indexes and row level security. Paused while I focus on the OutSystems version.',
    tags: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
    githubUrl: 'https://github.com/Rui-Passos/mare-surf-school',
    status: 'in-progress',
  },
  {
    id: 'barbearia',
    index: '05',
    title: 'Barbearia do Bairro',
    subtitle: 'barbershop website · alfornelos · in progress',
    description:
      'Website for a local barbershop with a back-office panel to manage photos, text and services, backed by Supabase.',
    tags: ['HTML', 'CSS', 'JS', 'Supabase'],
    status: 'in-progress',
  },
  {
    id: 'noc-ping',
    index: '06',
    title: 'NOC Ping Checker',
    subtitle: 'full-stack network tool · open source',
    description:
      'Web interface for network diagnostics via ping commands. Python FastAPI back-end with REST API and CORS. My first full-stack project built from scratch.',
    tags: ['Python', 'FastAPI', 'REST API', 'HTML', 'JS'],
    githubUrl: 'https://github.com/Rui-Passos/First-Full-Stack-Project',
    status: 'open-source',
  },
]
