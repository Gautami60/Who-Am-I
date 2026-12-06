export interface TechCategory {
  id: string;
  label: string;
  summary: string;
  items: {
    name: string;
    context: string;
    evidence: string;
  }[];
}

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'ai-ml',
    label: 'AI / MACHINE LEARNING',
    summary: 'Applied modeling, computer vision experimentation, and LLM-assisted system design.',
    items: [
      {
        name: 'Python',
        context: 'Core ML & backend scripting',
        evidence: 'Used across ANRITYA, Crack Study, Reverse-Engineering Engine, and ATS service',
      },
      {
        name: 'Convolutional Neural Networks (CNNs)',
        context: 'Image classification & evaluation',
        evidence: 'Trained and evaluated in Nano-Silicon Crack Detection',
      },
      {
        name: 'TensorFlow & PyTorch',
        context: 'Model experimentation',
        evidence: 'Explored in Colab research notebooks and computer vision studies',
      },
      {
        name: 'OpenCV & scikit-learn',
        context: 'Preprocessing & evaluation metrics',
        evidence: 'Applied in Crack Study and ML evaluation workflows',
      },
      {
        name: 'LLM APIs & Agentic Workflows',
        context: 'Structured reasoning & explanation',
        evidence: 'Used in CHAKSHU, Reverse-Engineering Engine, and AI studio prototypes',
      },
    ],
  },
  {
    id: 'software',
    label: 'SOFTWARE DEVELOPMENT',
    summary: 'Building modular web interfaces, typed backends, and service boundaries.',
    items: [
      {
        name: 'TypeScript & JavaScript',
        context: 'Primary application languages',
        evidence: 'Used across NIJAKAVACH, Reverse-Engineering Engine, Fitcheck, and HackaHost',
      },
      {
        name: 'React & Next.js',
        context: 'Interactive UI & App Router',
        evidence: 'Used in CHAKSHU, NIJAKAVACH, Fitcheck, and GDGoist ATS Leaderboard',
      },
      {
        name: 'FastAPI',
        context: 'Python APIs & ML/analysis endpoints',
        evidence: 'Used in Reverse-Engineering Engine and GDGoist ATS service',
      },
      {
        name: 'Node.js & Express',
        context: 'REST backends & orchestration',
        evidence: 'Used in NIJAKAVACH, GDGoist ATS Leaderboard, Fitcheck, and HackaHost',
      },
      {
        name: 'Tailwind CSS',
        context: 'Responsive component styling',
        evidence: 'Used across frontend workspaces',
      },
    ],
  },
  {
    id: 'data-storage',
    label: 'DATA & STORAGE',
    summary: 'Relational schemas, document stores, object storage, and cloud sync.',
    items: [
      {
        name: 'SQL / PostgreSQL',
        context: 'Schema isolation & relational modeling',
        evidence: 'Specified across NIJAKAVACH multi-schema architecture',
      },
      {
        name: 'MongoDB',
        context: 'Document persistence',
        evidence: 'Used in GDGoist ATS Leaderboard and Fitcheck backends',
      },
      {
        name: 'Supabase & AWS S3 / MinIO',
        context: 'Cloud sync & presigned object storage',
        evidence: 'Used in CHAKSHU, GDGoist ATS Leaderboard, and NIJAKAVACH',
      },
      {
        name: 'NumPy & Pandas',
        context: 'Data preparation & analysis',
        evidence: 'Used in ML notebooks and evaluation pipelines',
      },
    ],
  },
  {
    id: 'workflow',
    label: 'DEVELOPMENT WORKFLOW',
    summary: 'Collaborative engineering, containerization, and disciplined tooling.',
    items: [
      {
        name: 'Git & GitHub',
        context: 'Version control & collaboration',
        evidence: 'Used across solo repositories and team hackathon builds',
      },
      {
        name: 'Turborepo & pnpm Workspaces',
        context: 'Monorepo coordination',
        evidence: 'Used in NIJAKAVACH multi-service repository',
      },
      {
        name: 'REST APIs & Docker',
        context: 'Service contracts & local environments',
        evidence: 'Used in Reverse-Engineering Engine and NIJAKAVACH infrastructure',
      },
      {
        name: 'AI-Assisted Engineering Tools',
        context: 'Workflow acceleration & verification',
        evidence: 'Integrated thoughtfully into research, prototyping, and debugging',
      },
    ],
  },
];
