// data/site.ts — single source of truth for all portfolio content

export interface NavLink {
  label: string;
  href: string;
}

export interface ResearchInterest {
  title: string;
  tags: string[];
  /** bento size: 'wide' spans 2 cols, 'normal' spans 1 */
  size?: 'wide' | 'normal';
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  rankNote: string;
  coursework: string[];
}

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  date: string;
  bullets: string[];
  githubUrl?: string;
  doiUrl?: string;
  articleUrl?: string;
  pdfUrl?: string;
}

export interface Project {
  title: string;
  description: string[];
  stack: string;
  tags: string[];
  githubUrl?: string;
  note?: string;
  keyMetric?: string;   // prominent badge e.g. "83% Precision@5"
  /** gradient stops for the visual card header (tailwind-safe inline values) */
  headerGradient?: [string, string];
  /** optional project screenshot/image in public/projects/ */
  image?: string;
}

export interface OpenSourceContrib {
  repo: string;
  prUrl: string;
  prLabel: string;
  description: string;
  prStatus: 'merged' | 'open';
}

export interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Honor {
  title: string;
  org: string;
  year: string;
  note?: string;
}

export interface Certification {
  title: string;
  org: string;
  year: string;
}

export interface Conference {
  name: string;
  venue: string;
  role: string;
  year: string;
}

export interface ExtracurricularActivity {
  title: string;
  org: string;
  year: string;
  note?: string;
}

export interface Reference {
  name: string;
  title: string;
  role: string;
  email: string;
  institution: string;
}

export const siteConfig = {
  // ── Identity ──────────────────────────────────────────────────────────────
  url: 'https://huzaiz.vercel.app', // Replace with your Vercel URL after deployment
  name: 'Huzaiz Khalid Qureshi',
  shortName: 'Huzaiz',
  tagline: 'Graduate Researcher in NLP, RAG & Information Retrieval',
  about:
    'Computer and Information Sciences graduate from PIEAS with research-oriented experience in Artificial Intelligence, Natural Language Processing, recommender systems, Retrieval-Augmented Generation (RAG), semantic search, and vector embeddings. Author of a peer-reviewed journal paper on multilingual job title matching. Interested in developing intelligent information systems through empirical experimentation, semantic representation, and modern AI methods.',

  // ── Profile photo ─────────────────────────────────────────────────────────
  profileImage: '/profile.png', // place profile.png (or .jpg) in public/
  profileInitials: 'HK',        // shown if the image is missing

  // ── Contact ───────────────────────────────────────────────────────────────
  email: 'huzaizkhalid.pk@gmail.com',
  location: 'Multan, Pakistan',
  wechat: 'huzaizkhalid_cs',
  github: 'https://github.com/HuzaizKhalid',
  linkedin: 'https://www.linkedin.com/in/huzaizkhalidqureshi-2a72b4243/',
  cvUrl: '/Huzaiz_Khalid_Qureshi_CV.pdf',

  // ── Navigation ────────────────────────────────────────────────────────────
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Research', href: '#research' },
    { label: 'Education', href: '#education' },
    { label: 'Publications', href: '#publications' },
    { label: 'Projects', href: '#projects' },
    { label: 'Open Source', href: '#open-source' },
    { label: 'Experience', href: '#experience' },
    { label: 'Honors', href: '#honors' },
    { label: 'Contact', href: '#contact' },
  ] as NavLink[],

  // ── Research Interests ───────────────────────────────────────────────────
  researchInterests: [
    {
      title: 'Natural Language Processing & LLMs',
      tags: ['Sentiment Analysis', 'Text Classification', 'Transformer Embeddings'],
      size: 'wide',
    },
    {
      title: 'Recommender Systems & Personalization',
      tags: ['Career Recommendation', 'Semantic Matching', 'Precision@K / Recall@K'],
      size: 'normal',
    },
    {
      title: 'Deep Learning & Data Mining',
      tags: ['Text Mining', 'Fake News Detection', 'Representation Learning'],
      size: 'normal',
    },
    {
      title: 'Retrieval-Augmented Generation (RAG)',
      tags: ['Information Retrieval', 'Semantic Search', 'Pinecone', 'Gemini'],
      size: 'wide',
    },
    {
      title: 'Vector Embeddings & Representation Learning',
      tags: ['Multilingual Embeddings', 'Intelligent Information Systems', 'Zero-Shot Evaluation'],
      size: 'normal',
    },
  ] as ResearchInterest[],

  // ── Education ─────────────────────────────────────────────────────────────
  education: [
    {
      degree: 'B.S. in Computer and Information Sciences',
      institution: 'Pakistan Institute of Engineering and Applied Sciences (PIEAS)',
      location: 'Islamabad, Pakistan',
      period: 'Sep 2021 – Jul 2025',
      rankNote: 'PIEAS Rank #3 in Pakistan · QS World Rank #560 (2027)',
      coursework: [
        'Database Management Systems',
        'Operating Systems',
        'Parallel and Distributed Programming',
        'Computer Networks',
        'Advanced Algorithms',
        'Data Structures',
        'Computer Security',
        'Software Architecture',
      ],
    },
    {
      degree: 'FSc Pre-Engineering (HSSC)',
      institution: 'Punjab Group of Colleges (PGC), Multan',
      location: 'Multan, Pakistan',
      period: '2019 – 2021',
      rankNote: '1060 / 1100 Marks · 96%',
      coursework: ['Physics', 'Chemistry', 'Mathematics', 'English'],
    },
  ] as Education[],

  // ── Publications ──────────────────────────────────────────────────────────
  publications: [
    {
      title:
        'Zero-Shot Multilingual Embeddings vs Character N-Gram TF-IDF for Job Title Matching: A Per-Language Evaluation on TalentCLEF 2025',
      authors: 'H. K. Qureshi',
      venue: 'International Journal of Advanced Research, Vol. 3, Issue 7, pp. 3622–3631',
      date: 'Nov 2026',
      bullets: [
        'Evaluated multilingual-e5-base, LaBSE, and bge-m3 zero-shot against a character n-gram TF-IDF baseline on TalentCLEF 2025 Task A in English, Spanish, German, and Chinese.',
        'Reported MAP@100, MRR, NDCG@10, P@5, and R@100 with bootstrap standard errors and paired bootstrap confidence intervals; embeddings improved MAP@100 by 0.06–0.10 in English and Chinese.',
        'Released code and result files for reproduction.',
      ],
      githubUrl: 'https://github.com/HuzaizKhalid/talentclef-job-title-matching',
      doiUrl: 'https://doi.org/10.5281/zenodo.24551019',
      articleUrl: 'https://ijournalar.com/site/index.php/ijar/article/view/1753',
      pdfUrl: 'https://ijournalar.com/site/index.php/ijar/article/view/1753/1327',
    },
  ] as Publication[],

  // ── Projects ──────────────────────────────────────────────────────────────
  projects: [
    {
      title: 'AI-Integrated Social Media Platform for Intelligent Career Recommendation',
      description: [
        'Framed AI-driven job recommendation as a retrieval and representation-learning problem; evaluated embedding models and retrieval depth (K), achieving 83% Precision@5 across test runs.',
        'Built a RAG pipeline (transformer embeddings, Pinecone, Gemini) for recommendation generation.',
        'Conducted a systematic literature review and ablations over embedding choice and retrieval depth.',
        'Evaluated recommendation quality with Precision@K, Recall@K, and NDCG, and analyzed explainability, bias, fairness, privacy, and ethics in AI-based recommendation systems.',
      ],
      stack: 'Pinecone · RAG · Python · Gemini',
      tags: ['RAG', 'Pinecone', 'Gemini', 'NLP', 'Recommendation'],
      note: 'Undergraduate Thesis · Supervisor: Dr. Abdul Majid, Dept. of CIS, PIEAS',
      keyMetric: '83% Precision@5',
      headerGradient: ['#134e4a', '#14532d'],
    },
    {
      title: 'NLP-Based Sentiment Analysis',
      description: [
        'Benchmarked TF-IDF + Logistic Regression against MiniLM sentence embeddings on IMDB reviews using a 5K/1K train-test split.',
        'TF-IDF achieved 86.8% macro-F1, outperforming the embedding approach by 6.2 percentage points, motivating closer analysis of embedding suitability for short-text sentiment tasks.',
      ],
      stack: 'TF-IDF · MiniLM · IMDB Reviews',
      tags: ['NLP', 'TF-IDF', 'MiniLM', 'Sentiment Analysis'],
      githubUrl: 'https://github.com/HuzaizKhalid/imdb-sentiment-analysis.git',
      keyMetric: '86.8% macro-F1',
      headerGradient: ['#1e1b4b', '#312e81'],
    },
    {
      title: 'Fake News Detection using Machine Learning',
      description: [
        'Compared Logistic Regression, Random Forest, Naive Bayes, and SVM on 10K articles using TF-IDF and linguistic features.',
        'Random Forest achieved 97.9% macro-F1 using 5-fold cross-validation.',
      ],
      stack: 'TF-IDF · Scikit-learn',
      tags: ['NLP', 'TF-IDF', 'Scikit-learn', 'Fake News Detection'],
      githubUrl: 'https://github.com/HuzaizKhalid/Fake-News-Detection-using-Machine-Learning.git',
      keyMetric: '97.9% macro-F1',
      headerGradient: ['#0c4a6e', '#164e63'],
    },
  ] as Project[],

  // ── Open Source Contributions ─────────────────────────────────────────────
  openSource: [
    {
      repo: 'pgvector/pgvector-python',
      prUrl: 'https://github.com/pgvector/pgvector-python/pull/174',
      prLabel: 'PR #174',
      prStatus: 'merged',
      description:
        "Contributed type safety annotations and parameter docstring updates to the official Python SDK for PostgreSQL's pgvector extension, improving developer ergonomics and index parameter clarity.",
    },
    {
      repo: 'qdrant/qdrant-client',
      prUrl: 'https://github.com/qdrant/qdrant-client/pull/1677',
      prLabel: 'PR #1677',
      prStatus: 'merged',
      description:
        'Enhanced parameter documentation and typing for vector search distance functions and HNSW search configuration in the official Qdrant Python Client.',
    },
  ] as OpenSourceContrib[],

  // ── Experience ────────────────────────────────────────────────────────────
  experience: [
    {
      title: 'Software Engineer – AI/ML & Research-Oriented Development',
      company: 'Cyberify',
      location: 'Multan, Pakistan',
      period: 'Oct 2025 – Sep 2026',
      bullets: [
        'Built and maintained production RAG-based retrieval systems, translating research-stage pipelines into reliable, deployed services.',
        'Owned the engineering side of semantic retrieval infrastructure: indexing strategy, embedding refresh cycles, and API integration for downstream applications.',
        'Ran comparative model evaluations (Precision@K, Recall@K, NDCG) to guide production configuration decisions rather than one-off research benchmarks.',
        'Collaborated cross-functionally to turn AI/ML experimentation into shipped features under real time and reliability constraints.',
      ],
    },
    {
      title: 'AI/ML Fellow',
      company: 'Bytewise Limited',
      location: 'Pakistan',
      period: '2024',
      bullets: [
        'Selected as a Top Performer in the Bytewise Fellowship Program from a pool of 15,000+ applicants.',
        'Completed an intensive fellowship covering AI/ML fundamentals, hands-on model building, and applied problem-solving.',
      ],
    },
    {
      title: 'AI Intern',
      company: 'Disruptive AI',
      location: 'Pakistan',
      period: '2023',
      bullets: [
        'Completed an internship focused on practical AI/ML development and applied research tasks.',
        'Received an Internship Completion Certificate for contributions during the program.',
      ],
    },
  ] as Experience[],

  // ── Skills ────────────────────────────────────────────────────────────────
  skills: [
    {
      category: 'Programming',
      skills: ['Python', 'C++', 'SQL', 'JavaScript', 'TypeScript'],
    },
    {
      category: 'AI / Machine Learning',
      skills: ['Machine Learning', 'Deep Learning', 'Natural Language Processing', 'LLMs', 'Transformer Embeddings'],
    },
    {
      category: 'Information Retrieval',
      skills: ['Retrieval-Augmented Generation (RAG)', 'Vector Embeddings', 'Semantic Search', 'Pinecone', 'Recommender Systems'],
    },
    {
      category: 'Software / Development',
      skills: ['SQL/NoSQL Databases', 'Authentication Systems', 'REST API Integration', 'Full-Stack Development'],
    },
    {
      category: 'Research / Tools',
      skills: ['Experimental Design & Evaluation', 'Comparative Analysis', 'Technical Documentation', 'Academic Writing', 'Git'],
    },
  ] as SkillGroup[],

  // ── Honors & Awards ───────────────────────────────────────────────────────
  honors: [
    {
      title: 'Chief Minister Honhaar Scholarship',
      org: 'Government of the Punjab',
      year: '2025',
      note: 'Merit-based, full tuition',
    },
    {
      title: 'Top Performer, Bytewise Fellowship Program',
      org: 'Bytewise Limited',
      year: '2024',
      note: 'Selected from 15,000+ applicants',
    },
    {
      title: "Prime Minister's Youth Laptop Scheme",
      org: 'Government of Pakistan / HEC',
      year: '2023',
      note: 'National merit award',
    },
  ] as Honor[],

  // ── Certifications ────────────────────────────────────────────────────────
  certifications: [
    { title: 'Introduction to Computational Thinking', org: 'The Open University (OpenLearn)', year: '2026' },
    { title: 'Seizing the Full Potential of AI', org: 'ADB Institute', year: '2026' },
    { title: 'Fellowship Completion Certificate', org: 'Bytewise Limited', year: '2024' },
    { title: 'Internship Completion Certificate', org: 'Disruptive AI', year: '2023' },
    { title: 'JavaScript Course Certificate', org: 'GDSC PIEAS', year: '2022' },
  ] as Certification[],

  // ── Conferences ───────────────────────────────────────────────────────────
  conferences: [
    { name: 'ICCA-25', venue: 'Salim Habib University, Karachi', role: 'Attendee', year: '2025' },
    { name: "ICACS'24", venue: 'University of Lahore', role: 'Attendee', year: '2024' },
    { name: 'AI and Industrial Advancement Exhibition & Seminar', venue: 'Multan', role: 'Attendee', year: '2024' },
  ] as Conference[],

  // ── Languages ─────────────────────────────────────────────────────────────
  languages: ['English — Fluent (Medium of Instruction · English Proficiency Certificate, PIEAS)'],

  // ── Extracurricular Activities ───────────────────────────────────────────
  extracurricular: [
    {
      title: 'Volleyball Runner-Up',
      org: 'Inter-Departmental Sports Gala, PIEAS',
      year: '2023',
      note: 'Sportics PIEAS',
    },
    {
      title: 'Poster Presentation, AiML-Com25',
      org: 'Institute of Space Technology, Islamabad',
      year: '2025',
      note: 'British Council · i-SIT Islamabad Chapter',
    },
    {
      title: 'Dart Winner',
      org: 'Sports Week Spring, PIEAS',
      year: '2023',
      note: 'Sportics PIEAS',
    },
    {
      title: 'Cricket Winner',
      org: 'Sports Week Spring, PIEAS',
      year: '2023',
      note: 'Sportics PIEAS',
    },
    {
      title: 'Webinar Participant — AI & ML Applications in Software Engineering',
      org: 'UET Lahore (NWF)',
      year: '2024',
    },
  ] as ExtracurricularActivity[],

  // ── Academic References ───────────────────────────────────────────────────
  references: [
    {
      name: 'Dr. Abdul Majid',
      title: 'Professor, Dept. of CIS, PIEAS',
      role: 'Thesis Supervisor',
      email: 'abdulmajiid@pieas.edu.pk',
      institution: 'PIEAS',
    },
    {
      name: 'Dr. Ijaz Hussain',
      title: 'Principal Scientist & Professor, Dept. of CIS, PIEAS',
      role: 'Academic Reference',
      email: 'ijazhussain@pieas.edu.pk',
      institution: 'PIEAS',
    },
  ] as Reference[],

  // ── Visual effects (set any to false to disable) ──────────────────────────
  effects: {
    aurora: true,       // drifting gradient blob background
    cursorGlow: true,   // soft radial spotlight following cursor + dot grid
    tilt: true,         // 3-D tilt + spotlight border on cards
    magnetic: true,     // magnetic button attraction
    particles: true,    // canvas node graph in hero
    marquee: true,      // keyword ticker strip below hero
    noise: true,        // subtle grain texture overlay
  },
};
