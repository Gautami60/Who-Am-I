export type ProjectVisualKind =
  | 'chakshu'
  | 'anritya'
  | 'reverse'
  | 'nijakavach'
  | 'ats'
  | 'fitcheck'
  | 'crack';

export interface ProjectMetric {
  label: string;
  value: string;
  note: string;
}

export interface VerifiedProjectMedia {
  src: string;
  label: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  nativeTitle?: string;
  subtitle: string;
  category: string;
  tier: 'primary' | 'secondary';
  status: string;
  role: string;
  year: string;
  visualKind: ProjectVisualKind;
  screenshotSlug: string;
  verifiedMedia?: VerifiedProjectMedia[];
  shortDescription: string;
  overview: string;
  problem: string;
  whyItMatters: string;
  contribution: string;
  technicalApproach: string;
  architectureSteps?: { stage: string; detail: string }[];
  technologies: string[];
  challengesAndLearning: string;
  metrics?: ProjectMetric[];
  links: {
    github?: string;
    demo?: string;
  };
  honestyNote?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'chakshu',
    index: '01',
    title: 'CHAKSHU',
    nativeTitle: 'चक्षु',
    subtitle: 'Tropical Cyclone AI Satellite Vision & Decision-Support Suite',
    category: 'Agentic AI / Cyclone Intelligence',
    tier: 'primary',
    status: 'Deployed Prototype (SIH 2026 PS 26070)',
    role: 'Collaborative Project Contributor',
    year: '2026',
    visualKind: 'chakshu',
    screenshotSlug: 'chakshu',
    shortDescription:
      'An intelligent cyclone-monitoring and short-horizon decision-support suite organizing multi-source satellite telemetry, role-scoped workflows, and advisory context.',
    overview:
      'CHAKSHU (चक्षु) explores how AI-assisted workflows and structured meteorological interfaces can support cyclone identification, classification, and short-horizon transition intelligence across North Indian Ocean systems.',
    problem:
      'During rapidly evolving cyclonic events, forecasters must synthesize multi-source satellite observations, historical analogues, and operational advisories under tight time pressure across scattered interfaces.',
    whyItMatters:
      'Clear, synchronized decision-support tools reduce friction between raw satellite observation cycles and structured advisory drafting—helping analytical teams reason faster without replacing human meteorological authority.',
    contribution:
      'Contributed within the collaborative SIH team working on framing intelligent cyclone workflows, system structure, and decision-support presentation. Built as an analytical suite rather than an official replacement for IMD forecasts.',
    technicalApproach:
      'Structured around synchronized observation cycles spanning 11 North Indian Ocean cyclone systems and 365 indexed cases, paired with Next.js operational views, Supabase cloud synchronization, and role-based access profiles (Duty Forecaster, Research Scientist, System Admin).',
    architectureSteps: [
      { stage: '01 / Telemetry Hydration', detail: 'Multi-source satellite observations organized across 11 cyclone tracks and 365 observation cases.' },
      { stage: '02 / Cloud Replication', detail: 'Supabase-backed synchronization keeping operational views consistent across sessions.' },
      { stage: '03 / Role-Scoped Views', detail: 'Distinct workflows for Duty Forecaster, Research Scientist, and Admin personas.' },
      { stage: '04 / Advisory Support', detail: 'Structured IMD / RSMC New Delhi advisory framing for human-in-the-loop review.' },
    ],
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'AI/ML Workflows', 'Agentic Decision Support'],
    challengesAndLearning:
      'Learned how critical operational restraint is in high-stakes domains: clearly marking a system as decision-support, enforcing role boundaries, and surfacing uncertainty rather than overclaiming autonomous forecasting.',
    links: {
      demo: 'https://chakshu.cpojha.com',
    },
    honestyNote:
      'Analytical & decision-support prototype; designed to assist human forecasters, not replace official RSMC / IMD warnings.',
  },
  {
    id: 'anritya',
    index: '02',
    title: 'ANRITYA',
    subtitle: 'Forecast Reliability & Precipitation Bust Intelligence',
    category: 'Machine Learning / Forecast Reliability',
    tier: 'primary',
    status: 'SIH 2026 Evaluated Study',
    role: 'Collaborative Team Member — ML & Evaluation Exploration',
    year: '2026',
    visualKind: 'anritya',
    screenshotSlug: 'anritya',
    shortDescription:
      'A machine learning investigation into why precipitation forecasts fail—combining magnitude error with probabilistic calibration and bust detection.',
    overview:
      'ANRITYA investigates forecast reliability and precipitation bust intelligence in the context of Smart India Hackathon (SIH) 2026 collaborative work, focusing on quantifying when weather forecasts diverge sharply from observed rainfall.',
    problem:
      'Standard weather forecasts often report point predictions without communicating the risk of a "forecast bust"—a sudden, high-impact miss in precipitation intensity or occurrence.',
    whyItMatters:
      'In agriculture, urban drainage, and disaster preparedness, knowing how trustworthy a precipitation forecast is—and how well calibrated its probabilities are—matters as much as the rainfall estimate itself.',
    contribution:
      'Worked collaboratively as part of the project team exploring data preparation, probabilistic evaluation metrics, and model reliability analysis rather than claiming sole ownership of the entire system.',
    technicalApproach:
      'Evaluated forecast performance across both regression error (Mean Absolute Error) and probabilistic bust classification—checking ranking discrimination (ROC-AUC, PR-AUC), thresholded balance (F1), and probability calibration (Brier Score and Brier Skill Score against climatology/reference).',
    architectureSteps: [
      { stage: '01 / Magnitude Error', detail: 'Measured continuous rainfall deviation via Mean Absolute Error (2.77 mm/day).' },
      { stage: '02 / Bust Discrimination', detail: 'Assessed event separation under class imbalance using ROC-AUC (0.9144) and PR-AUC (0.7092).' },
      { stage: '03 / Calibration Audit', detail: 'Verified probability reliability with Brier Score (0.0402) and Brier Skill Score (0.6473).' },
    ],
    technologies: ['Python', 'Applied Machine Learning', 'Probabilistic Calibration', 'Data Science'],
    challengesAndLearning:
      'Discovered why a single accuracy number misleads on rare extreme events: pairing PR-AUC with Brier Skill Score gives a much more honest picture of whether probabilities are genuinely useful.',
    metrics: [
      { label: 'MAE', value: '2.77 mm/day', note: 'Continuous precipitation error' },
      { label: 'ROC-AUC', value: '0.9144', note: 'Ranking discrimination' },
      { label: 'PR-AUC', value: '0.7092', note: 'Precision-recall under imbalance' },
      { label: 'F1 Score', value: '0.8040', note: 'Balanced bust detection' },
      { label: 'Brier Score', value: '0.0402', note: 'Probabilistic accuracy' },
      { label: 'Brier Skill Score', value: '0.6473', note: 'Skill over baseline reference' },
    ],
    links: {},
    honestyNote:
      'Metrics reflect reported evaluation runs from collaborative SIH 2026 project work; presented as collaborative research/engineering rather than solo work.',
  },
  {
    id: 'reverse-engineering-engine',
    index: '03',
    title: 'AI-POWERED REVERSE-ENGINEERING ENGINE',
    subtitle: 'Radare2 Binary Analysis Paired with LLM Explanation Layers',
    category: 'AI / Software Analysis',
    tier: 'primary',
    status: 'Hack2Hire Winning Project',
    role: 'Project Contributor (Collaborative Team Win)',
    year: '2025',
    visualKind: 'reverse',
    screenshotSlug: 'reverse-engineering',
    shortDescription:
      'A full-stack binary inspection platform combining automated Radare2 disassembly and control-flow extraction with LLM-generated plain-English and pseudocode explanations.',
    overview:
      'Built as part of a Hack2Hire-winning team effort, this platform bridges low-level static binary inspection and accessible comprehension—allowing users to upload compiled binaries and inspect extracted functions alongside AI-assisted explanations.',
    problem:
      'Reading raw assembly, function jump tables, and control-flow graphs in traditional reverse-engineering suites has a steep cognitive barrier for students, security learners, and developers auditing unfamiliar binaries.',
    whyItMatters:
      'Pairing deterministic static analysis tools like Radare2 with structured LLM explanations accelerates learning and triage while keeping disassembly grounded in actual extracted artifacts.',
    contribution:
      'Contributed as a project team member on the collaborative Hack2Hire build—working alongside teammates rather than acting as sole creator or project lead.',
    technicalApproach:
      'A React + Vite + TypeScript frontend communicates via REST with a FastAPI server and background analysis worker. The worker runs Radare2 (`aflj`, `pdfj`, `agj`) to persist JSON artifacts for functions, disassembly, and control-flow graphs, while the explanation endpoint caches LLM-generated summaries, step-by-step walkthroughs, Python-style pseudocode, and suspicious behavior flags.',
    architectureSteps: [
      { stage: '01 / Binary Upload', detail: 'Accepts .exe, .elf, .apk, or .dll uploads via FastAPI /upload/ and tracks job status.' },
      { stage: '02 / Radare2 Worker', detail: 'Runs aflj (functions), pdfj (disassembly), and agj (control-flow graph) into JSON artifacts.' },
      { stage: '03 / Disassembly UI', detail: 'Interactive React + TypeScript function list and instruction viewer.' },
      { stage: '04 / Cached LLM Layer', detail: 'Generates plain-English walkthroughs, pseudocode, and behavior notes with server/client caching.' },
    ],
    technologies: ['FastAPI', 'Python', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Radare2', 'LLM APIs', 'Docker'],
    challengesAndLearning:
      'Saw firsthand how deterministic static tooling and generative models complement each other—when the LLM prompt is grounded in actual disassembled instructions rather than guessing from filenames.',
    links: {
      github: 'https://github.com/CrazyBong/AI-Powered-Reverse-Engineering-Engine',
    },
    honestyNote:
      'Collaborative team project built for Hack2Hire (Winner); Gautami contributed as a team member, not sole author.',
  },
  {
    id: 'nijakavach',
    index: '04',
    title: 'NIJAKAVACH',
    nativeTitle: 'निजकवच',
    subtitle: 'Evidence-First Personal Data Exposure & DPDP Removal Architecture',
    category: 'Privacy Technology / System Architecture',
    tier: 'primary',
    status: 'Architecture & Monorepo Foundation (In Progress)',
    role: 'Architect & Primary Developer',
    year: '2026',
    visualKind: 'nijakavach',
    screenshotSlug: 'nijakavach',
    shortDescription:
      'A privacy-first product concept and event-driven microservices monorepo structured around India’s DPDP Act 2023 Section 12 erasure workflows.',
    overview:
      'NIJAKAVACH (निजकवच) explores how individuals in India can audit where their personal data—starting with phone numbers—appears across public directories and data brokers, and orchestrate lawful, evidence-backed removal tracking.',
    problem:
      'Personal contact details proliferate across public directories and lead aggregators with no unified audit trail, and existing opt-out attempts rarely verify whether data actually stays removed.',
    whyItMatters:
      'A request acknowledgment is not proof of erasure. Designing around cryptographic evidence, strict PII isolation, and independent verification rechecks treats consumer privacy as an engineering invariant.',
    contribution:
      'Led product thinking, domain modeling, DPDP Act 2023 workflow design, and Turborepo microservices scaffolding across 12 service workspaces and 9 shared contracts/security packages.',
    technicalApproach:
      'Architected as a pnpm + Turborepo TypeScript monorepo separating Next.js web UI, API gateway, identity, encrypted user PII (AES-256-GCM + keyed HMAC indexing), RabbitMQ scan dispatch, S3/MinIO evidence storage, and a SHA-256 hash-chained audit service across a 6-stage lifecycle: Discover → Review → Authorise → Submit → Track → Verify.',
    architectureSteps: [
      { stage: '01 / Discover & Review', detail: 'Rate-limited public source scans capture DOM snippets and SHA-256 digests into object storage.' },
      { stage: '02 / Authorise & Submit', detail: 'Explicit DPDP Act 2023 Sec. 12 statutory authorization dispatches channel-specific removal notices.' },
      { stage: '03 / Track & Verify', detail: 'Independent scheduled rechecks confirm true deletion and alert on relisting.' },
    ],
    technologies: ['TypeScript', 'Next.js', 'Node.js', 'Turborepo', 'pnpm', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Zod', 'MinIO / S3'],
    challengesAndLearning:
      'Designing bounded microservices and cryptographic auditability taught me how complex state machines (especially distinguishing "submitted" from "verified removed") must be encoded at the contract level early on.',
    links: {
      github: 'https://github.com/Gautami60/NIJAKAVACH',
    },
    honestyNote:
      'Architectural engineering, monorepo scaffolding, and system design foundation—not a completed production-ready consumer platform.',
  },
  {
    id: 'gdgoist-ats-leaderboard',
    index: '05',
    title: 'GDGoist ATS LEADERBOARD',
    subtitle: 'Privacy-Conscious Campus Resume Parsing & Employability Platform',
    category: 'Full-Stack Development / Recruitment Tech',
    tier: 'secondary',
    status: 'Phased Build (Phase 1 Done, Phase 2 Partial, Phase 3 Planned)',
    role: 'Creator & Original Project Owner',
    year: '2025',
    visualKind: 'ats',
    screenshotSlug: 'ats-leaderboard',
    verifiedMedia: [
      {
        src: '/media/projects/ats-architecture.png',
        label: 'Architecture',
        caption: 'GDGoist ATS Leaderboard — Level 2 System Architecture (from GitHub repo)',
      },
      {
        src: '/media/projects/ats-uml.png',
        label: 'Data UML',
        caption: 'GDGoist ATS Leaderboard — Entity & Schema UML Diagram (from GitHub repo)',
      },
    ],
    shortDescription:
      'A multi-service campus web platform built in deliberate phases to evaluate resumes via ATS workflows, capture DPDP consent, and surface leaderboard rankings.',
    overview:
      'Created for the GDG OIST student developer ecosystem, this platform connects a React + Vite client, an Express API, a Python FastAPI ATS parser, MongoDB persistence, and AWS S3 presigned uploads.',
    problem:
      'Students rarely get structured, privacy-respecting feedback on how automated screening systems parse their resumes before campus placements.',
    whyItMatters:
      'Separating file storage, authentication/consent, and Python NLP/ATS scoring into loosely coupled services demonstrates practical full-stack architecture while respecting student data consent.',
    contribution:
      'Creator and original project owner—authored the architecture docs, PRD/phase roadmap, and coordinated the three-tier codebase.',
    technicalApproach:
      'Phase 1 completed user registration/JWT auth, RBAC, onboarding, consent logging, S3 presigned URL uploads, basic student dashboard, and leaderboard APIs. Phase 2 (ATS score computation, persistence, and visualization) is partially implemented; Phase 3 (GitHub profile scoring, badges, historical analytics) remains planned.',
    technologies: ['React', 'Vite', 'Node.js', 'Express', 'FastAPI', 'Python', 'MongoDB', 'AWS S3', 'JWT'],
    challengesAndLearning:
      'Managing multi-service integration across Node, Python, and presigned S3 uploads reinforced the value of shipping a solid Phase 1 core before expanding scoring intelligence.',
    links: {
      github: 'https://github.com/Gautami60/GDGoist-ATS-Leaderboard',
    },
    honestyNote:
      'Phase 1 core flows are implemented; Phase 2 scoring/insights are partially implemented and Phase 3 features remain planned.',
  },
  {
    id: 'fitcheck',
    index: '06',
    title: 'FITCHECK',
    subtitle: 'Exploratory AI Virtual Outfit Try-On & Style Prototype',
    category: 'Computer Vision / Virtual Try-On',
    tier: 'secondary',
    status: 'College Minor Project / Exploratory Prototype',
    role: 'Team Developer (College Minor Project)',
    year: '2025',
    visualKind: 'fitcheck',
    screenshotSlug: 'fitcheck',
    shortDescription:
      'An exploratory college minor project investigating virtual garment try-on using a Next.js frontend, Express/MongoDB backend, and Hugging Face IDM-VTON experiments.',
    overview:
      'FITCHECK experiments with combining a modern web upload flow with diffusion-based virtual try-on inference (IDM-VTON via Gradio client / Replicate) and outfit compatibility notes.',
    problem:
      'Online shoppers struggle to judge how a garment drapes or pairs with their existing wardrobe before purchasing.',
    whyItMatters:
      'Testing real inference APIs inside a full-stack web app exposes practical latency, image preprocessing, and queueing constraints that papers rarely highlight.',
    contribution:
      'Built and documented the Next.js frontend and Express/Cloudinary integration alongside VTON inference experiments as part of a college minor project.',
    technicalApproach:
      'Next.js (App Router, TypeScript, Tailwind CSS) client paired with an Express + Mongoose + Cloudinary backend and experimental @gradio/client calls targeting IDM-VTON.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Cloudinary', 'IDM-VTON / Gradio'],
    challengesAndLearning:
      'Hands-on experimentation showed why heavy image-generation pipelines need asynchronous job queues and careful preprocessing rather than synchronous request/response cycles.',
    links: {
      github: 'https://github.com/Gautami60/Fitcheck',
    },
    honestyNote:
      'Exploratory prototype built as a college minor project; not a production-ready virtual try-on service.',
  },
  {
    id: 'nano-silicon-crack-detection',
    index: '07',
    title: 'NANO-SILICON CRACK DETECTION',
    subtitle: 'CNN-Based Surface Defect Classification Study',
    category: 'Applied Machine Learning / Research Exploration',
    tier: 'secondary',
    status: 'Unpublished Study',
    role: 'Personal Model Training & Evaluation',
    year: '2025',
    visualKind: 'crack',
    screenshotSlug: 'nano-silicon',
    shortDescription:
      'An applied computer-vision study exploring preprocessing, augmentation, CNN training, and evaluation on nano-silicon particle imagery.',
    overview:
      'A focused ML experimentation notebook in Google Colab exploring automated visual detection of micro-scale cracks in nano-silicon particle images.',
    problem:
      'Manual visual inspection of microscopic particle surfaces is slow, subjective, and difficult to scale consistently across image batches.',
    whyItMatters:
      'Exploring how convolutional neural networks behave on specialized material-science imagery builds practical intuition around augmentation, overfitting, and evaluation discipline.',
    contribution:
      'Personally trained and evaluated the CNN model end-to-end—covering image preprocessing, data augmentation, training loops, evaluation, and inference experiments.',
    technicalApproach:
      'Implemented in Python inside Google Colab using TensorFlow, PyTorch, OpenCV, imgaug, scikit-learn, and ONNX tooling for repeatable preprocessing, CNN training, and evaluation.',
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'OpenCV', 'scikit-learn', 'NumPy', 'Pandas', 'Google Colab'],
    challengesAndLearning:
      'Working with constrained scientific imagery highlighted how heavily model generalization depends on careful preprocessing and augmentation rather than deeper architectures alone.',
    links: {
      github: 'https://github.com/Gautami60/Crack-study-ML-Model',
    },
    honestyNote:
      'Unpublished research exploration and ML notebook study—not a peer-reviewed publication.',
  },
];

export const PRIMARY_PROJECTS = PROJECTS.filter((p) => p.tier === 'primary');
export const SECONDARY_PROJECTS = PROJECTS.filter((p) => p.tier === 'secondary');
