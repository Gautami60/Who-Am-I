export interface ResearchEntry {
  id: string;
  badge: string;
  status: 'Published & Presented' | 'Unpublished Study';
  venue: string;
  year: string;
  title: string;
  description: string;
  details: { label: string; value: string }[];
  repoUrl?: string;
}

export const RESEARCH_ENTRIES: ResearchEntry[] = [
  {
    id: 'incode-2026',
    badge: 'CONFERENCE PAPER • PUBLISHED & PRESENTED',
    status: 'Published & Presented',
    venue: 'InCODE-2026 — International Conference on Innovation in Computing, Data and Electronics',
    year: '2026',
    title: 'Research Publication & Presentation at INCODE 2026',
    description:
      'Authored and formally presented academic research work at InCODE-2026, hosted by Oriental Institute of Science and Technology (OIST), Bhopal. Formal bibliographic citation and DOI metadata can be linked directly once proceedings indexing is finalized.',
    details: [
      { label: 'CONFERENCE', value: 'InCODE-2026 (OIST, Bhopal)' },
      { label: 'STATUS', value: 'Published & Presented' },
      { label: 'TRACK DOMAIN', value: 'Computing, Data & Intelligent Systems' },
      { label: 'CITATION / DOI', value: 'Pending final public index verification' },
    ],
  },
  {
    id: 'nano-silicon-study',
    badge: 'APPLIED ML EXPLORATION • UNPUBLISHED STUDY',
    status: 'Unpublished Study',
    venue: 'Independent Computer Vision & Deep Learning Experimentation',
    year: '2025',
    title: 'Crack Detection in Nano-Silicon Particle Images Using Convolutional Neural Networks',
    description:
      'An unpublished empirical study exploring automated micro-crack detection on nano-silicon particle imagery. Personally handled dataset preprocessing, image augmentation, CNN model training, and evaluation in Python/Colab.',
    details: [
      { label: 'APPROACH', value: 'CNN Image Classification & Preprocessing' },
      { label: 'ROLE', value: 'Personal Model Training & Evaluation' },
      { label: 'TOOLING', value: 'Python, TensorFlow, PyTorch, OpenCV' },
      { label: 'PUBLICATION STATUS', value: 'Unpublished Study (Open Notebook)' },
    ],
    repoUrl: 'https://github.com/Gautami60/Crack-study-ML-Model',
  },
];
