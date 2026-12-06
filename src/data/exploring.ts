export interface ExplorationTopic {
  index: string;
  title: string;
  note: string;
}

// Easy-to-update list of active learning and exploration themes.
export const CURRENTLY_EXPLORING: ExplorationTopic[] = [
  {
    index: '01',
    title: 'Machine Learning & AI Engineering',
    note: 'Moving beyond notebook prototypes toward reproducible evaluation, calibration, and clean inference boundaries.',
  },
  {
    index: '02',
    title: 'Agentic AI Systems',
    note: 'Understanding tool-using reasoning loops, structured state, and where human review must remain non-negotiable.',
  },
  {
    index: '03',
    title: 'LLM-Powered Applications',
    note: 'Grounding language models in deterministic parsers, static analyzers, and verifiable domain context.',
  },
  {
    index: '04',
    title: 'Data Science & Applied Research',
    note: 'Studying probabilistic metrics, imbalanced classification, and experimental rigor across scientific datasets.',
  },
  {
    index: '05',
    title: 'Software Architecture & System Design',
    note: 'Practicing modular service boundaries, asynchronous queues, privacy-by-design data flows, and type-safe contracts.',
  },
];
