export interface JourneyMilestone {
  id: string;
  year: '2026' | '2025' | '2024';
  category: 'Leadership' | 'Recognition' | 'Community' | 'Hackathon & Open Source';
  title: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
}

export const JOURNEY_YEARS: ('2026' | '2025' | '2024')[] = ['2026', '2025', '2024'];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'devfest-bhopal-2026',
    year: '2026',
    category: 'Community',
    title: 'Core Organizing Team — DevFest Bhopal 2026',
    organization: 'GDG Bhopal / Community Organizing Team',
    period: '2026',
    summary:
      'Collaborated within the core organizing team for DevFest Bhopal 2026, helping bring together 600+ developers, students, professionals, and speakers.',
    highlights: [
      'Contributed to pre-event content team preparation and messaging.',
      'Served as event-day anchor, guiding speaker transitions and audience flow.',
      'Coordinated alongside fellow organizers to support the end-to-end attendee experience.',
    ],
  },
  {
    id: 'gdg-oist-ops',
    year: '2026',
    category: 'Leadership',
    title: 'Operations Manager',
    organization: 'GDG on Campus OIST, Bhopal',
    period: '2025 – 2026',
    summary:
      'Managed community operations, scheduling, logistics, and cross-team coordination for student developer workshops and technical initiatives on campus.',
    highlights: [
      'Owned operational readiness for campus technical sessions and speaker events.',
      'Facilitated collaboration across student teams, mentors, and campus stakeholders.',
    ],
  },
  {
    id: 'incode-milestone',
    year: '2026',
    category: 'Recognition',
    title: 'Research Presentation at INCODE 2026',
    organization: 'OIST, Bhopal',
    period: '2026',
    summary:
      'Published and presented research work at InCODE-2026, bridging undergraduate engineering exploration with formal academic inquiry.',
    highlights: [
      'Prepared technical manuscript and delivered conference presentation.',
    ],
  },
  {
    id: 'sih-2026',
    year: '2026',
    category: 'Hackathon & Open Source',
    title: 'Smart India Hackathon (SIH) Participation',
    organization: 'National Innovation Initiative',
    period: '2026',
    summary:
      'Collaborated on high-stakes problem statements spanning cyclone satellite decision support (CHAKSHU) and precipitation forecast reliability (ANRITYA).',
    highlights: [
      'Worked within multidisciplinary teams under tight hackathon deadlines.',
    ],
  },
  {
    id: 'hack2hire-win',
    year: '2025',
    category: 'Recognition',
    title: 'Hack2Hire — Winning Team',
    organization: 'AI-Powered Reverse-Engineering Engine',
    period: '2025',
    summary:
      'Contributed to the winning team behind an automated binary analysis and LLM explanation platform combining Radare2, FastAPI, and React.',
    highlights: [
      'Collaborated on engineering and presenting a working end-to-end reverse-engineering assistant.',
    ],
  },
  {
    id: 'techsprint-2025',
    year: '2025',
    category: 'Community',
    title: 'Organizing Experience — TechSprint 2025',
    organization: 'Student Tech Community, OIST',
    period: '2025',
    summary:
      'Helped organize TechSprint 2025, supporting participant coordination, sprint logistics, and execution on campus.',
    highlights: [
      'Supported event operations and team coordination during the sprint.',
    ],
  },
  {
    id: 'hackathons-2025',
    year: '2025',
    category: 'Hackathon & Open Source',
    title: 'National Hackathons & Open-Source Programs',
    organization: 'NASA Space Apps • ML Bhopal • Synphack 3.0 • GSSoC',
    period: '2024 – 2025',
    summary:
      'Participated across collaborative hackathons and open-source sprints to test ideas under real constraints and learn from peer builders.',
    highlights: [
      'NASA Space Apps Challenge — Participation',
      'ML Bhopal Hackathon — Participation',
      'Synphack 3.0 — Participation',
      'GirlScript Summer of Code (GSSoC) — Participation',
    ],
  },
  {
    id: 'oist-start-2024',
    year: '2024',
    category: 'Leadership',
    title: 'Began B.Tech in CSE (Data Science)',
    organization: 'Oriental Institute of Science and Technology, Bhopal',
    period: '2024 – 2028',
    summary:
      'Started undergraduate studies in Computer Science & Engineering (Data Science), establishing foundations in Python, Git, algorithms, and applied machine learning.',
    highlights: [
      'Built early interactive web and ML experiments while joining campus developer communities.',
    ],
  },
];
