export type Count = { to: number; decimals?: number; prefix?: string; suffix?: string }
export type Metric = { label: string; text?: string; count?: Count }

export type Role = {
  role: string
  org: string
  period: string
  current?: boolean
  summary: string
  points: string[]
  metrics: Metric[]
  stack: string[]
}

export type Project = {
  title: string
  kicker: string
  period: string
  blurb: string
  metrics: Metric[]
  stack: string[]
  href?: string
}

const GH = 'https://github.com/sanasarin'

export const profile = {
  name: 'Sanah Sarin',
  role: 'AI Engineer',
  email: 'sarinsana12@gmail.com',
  location: 'Waterloo & Toronto, ON',
  links: {
    github: GH,
    linkedin: 'https://www.linkedin.com/in/sana-sarin',
  },

  intro: {
    prompt: 'who is sanah sarin?',
    tagline: 'AI Engineer. I teach autonomous agents to read the physical world.',
    highlights: [
      'AI Engineer · H2 Analytics',
      "Master's in Data Science & AI · Waterloo",
      'BSc Computer Science · U of T',
      'Published Researcher',
    ],
  },

  about: {
    title: 'I build the layer between AI and the real world.',
    paragraphs: [
      "I'm an AI Engineer at H2 Analytics, building the geospatial intelligence layer that lets autonomous AI agents reason about terrain, proximity and travel time. At the same time, I'm completing my Master's in Data Science & AI at the University of Waterloo with a 4.0 CGPA.",
      "Before AI, I shipped production iOS apps at Gamesys and Bally's Interactive, in one of the most heavily regulated industries in tech. That's where I learned to build systems that are fast, correct and dependable in production.",
    ],
    facts: [
      { k: 'Now', v: 'AI Engineer · H2 Analytics' },
      { k: 'Studying', v: 'MDSAI · University of Waterloo' },
      { k: 'Focus', v: 'Spatial AI · LLM agents · Explainable ML' },
      { k: 'Based in', v: 'Waterloo & Toronto, ON' },
    ],
  },

  experience: [
    {
      role: 'AI Engineer',
      org: 'H2 Analytics',
      period: 'May 2026 – Present',
      current: true,
      summary: 'Building the geospatial intelligence layer for autonomous AI spatial reasoning.',
      points: [
        'Architected a foundational geospatial intelligence layer for autonomous AI spatial reasoning, compressing 7TB of global mapping data into optimized 500GB regional slices.',
        'Engineered an AI-facing spatial toolset as an MCP server, filtering 87% of irrelevant map noise to deliver targeted proximity data to domain-scoped sub-agents.',
        'Designed a Python-native ingestion microservice on DuckDB and Cloud-Optimized GeoTIFFs, with 3ms raster lookups and 160ms spatial joins.',
      ],
      metrics: [
        { text: '7TB → 500GB', label: 'global map data, sliced' },
        { count: { to: 87, suffix: '%' }, label: 'map noise filtered' },
        { count: { to: 3, suffix: 'ms' }, label: 'raster lookups' },
      ],
      stack: ['Python', 'MCP', 'LangChain', 'DuckDB', 'PostGIS', 'GDAL', 'COGs', 'Docker'],
    },
    {
      role: 'Software Engineer (iOS / Product Engineering)',
      org: "Bally's Interactive",
      period: 'Sept 2024 – Sept 2025',
      summary: 'Production iOS features for a North American real-money gaming platform.',
      points: [
        'Designed reusable SwiftUI components with data-driven layouts, delivering consistent behavior and performance across iPhone and iPad.',
        'Integrated and validated client–server geolocation APIs, improving signal reliability by 25% for security, compliance and fraud prevention.',
        'Refactored shared UI infrastructure using Swift generics and protocols, reducing duplication by 30%.',
      ],
      metrics: [
        { count: { to: 25, prefix: '+', suffix: '%' }, label: 'geolocation reliability' },
        { count: { to: 30, prefix: '−', suffix: '%' }, label: 'duplicated UI code' },
      ],
      stack: ['Swift', 'SwiftUI', 'iOS', 'Geolocation APIs'],
    },
    {
      role: 'Software Engineer Intern (iOS)',
      org: 'Gamesys',
      period: 'May 2023 – Sept 2024',
      summary: 'Real-time, regulated iOS features shipped across multiple brands.',
      points: [
        'Built real-time, state-driven iOS features backed by live services, ensuring correctness and regulatory compliance across 3 regions.',
        'Applied asynchronous programming and comprehensive unit testing, reducing production defects by 35%.',
        'Drove cross-brand feature delivery with QA and product, shipping with zero production incidents.',
      ],
      metrics: [
        { count: { to: 35, prefix: '−', suffix: '%' }, label: 'production defects' },
        { count: { to: 0 }, label: 'production incidents' },
        { count: { to: 3 }, label: 'regulated regions' },
      ],
      stack: ['Swift', 'Async/await', 'XCTest', 'Live services'],
    },
    {
      role: 'Machine Learning Engineer',
      org: 'University of Toronto',
      period: 'May 2023 – Sept 2023',
      summary: 'LiDAR-based tree canopy detection for urban spatial analysis.',
      points: [
        'Designed a scalable pipeline for large LiDAR datasets, combining preprocessing, model inference and post-processing.',
        'Optimized data processing and clustering workflows to support large-scale spatial analysis.',
        'Evaluated outputs with quantitative metrics, reaching 88.6% accuracy across a 1 km² urban region.',
      ],
      metrics: [{ count: { to: 88.6, decimals: 1, suffix: '%' }, label: 'accuracy over 1 km²' }],
      stack: ['Python', 'LiDAR', 'Clustering', 'Spatial analysis'],
    },
  ] satisfies Role[],

  projects: [
    {
      title: 'Demystifying the Black Box',
      kicker: 'Explainable AI · Healthcare',
      period: '2026',
      blurb:
        'Classifies heartbeats from the MIT-BIH arrhythmia database with an attention-based sequence model, then audits whether its explanations are plausible to a cardiologist and faithful to what the model actually uses. Evaluated on unseen patients only.',
      metrics: [
        { count: { to: 5 }, label: 'heartbeat classes' },
        { count: { to: 3 }, label: 'models audited' },
      ],
      stack: ['PyTorch', 'Captum', 'SHAP', 'scikit-learn'],
      href: `${GH}/ecg-arrhythmia-xai`,
    },
    {
      title: 'FinBERT Financial Sentiment',
      kicker: 'NLP · Efficient fine-tuning',
      period: '2026',
      blurb: 'Fine-tuned FinBERT with LoRA and digit folding to read sentiment in financial text, at a fraction of the GPU memory of full fine-tuning.',
      metrics: [
        { count: { to: 97.1, decimals: 1, suffix: '%' }, label: 'test accuracy' },
        { count: { to: 40, prefix: '−', suffix: '%' }, label: 'GPU VRAM' },
      ],
      stack: ['Python', 'Hugging Face', 'LoRA', 'PyTorch'],
      href: `${GH}/FinBERT-Financial-Sentiment-Analysis-with-Pre-trained-Language-Models`,
    },
    {
      title: 'Rating vs. Sentiment',
      kicker: 'NLP · Consumer reviews',
      period: '2025',
      blurb: 'An end-to-end text pipeline that finds reviews whose star rating contradicts what the reviewer actually wrote, across 42,000 Yelp restaurant reviews.',
      metrics: [
        { count: { to: 28, prefix: '+', suffix: '%' }, label: 'classification accuracy' },
        { count: { to: 42, suffix: 'K' }, label: 'reviews analysed' },
      ],
      stack: ['Python', 'scikit-learn', 'PyTorch', 'DistilBERT'],
      href: `${GH}/Sentiment-Analysis`,
    },
  ] satisfies Project[],

  moreProjects: [
    { title: 'Airbnb Geospatial Pricing', note: '111K listings across 10 cities, spatial autocorrelation and price models', href: `${GH}/Airbnb-Geospatial-Price-Analysis` },
    { title: 'CodeNow', note: 'Interview-prep planner built around the forgetting curve · React, Django', href: `${GH}/CodeNow` },
    { title: 'Easy Chef', note: 'Full-stack recipe platform · React, Django REST, PostgreSQL', href: `${GH}/ChefNow` },
  ],

  education: [
    {
      school: 'University of Waterloo',
      degree: 'Master of Data Science and AI (Co-op)',
      period: 'Sept 2025 – Dec 2026',
      gpa: { to: 4.0, decimals: 1 },
      notes: ['Program Ambassador'],
    },
    {
      school: 'University of Toronto',
      degree: 'H.BSc Computer Science (PEY)',
      period: 'Sept 2020 – May 2025',
      gpa: { to: 3.8, decimals: 1 },
      notes: ['High Distinction', "Dean's List Scholar"],
    },
  ],

  teaching: {
    summary: 'Teaching Assistant at the University of Toronto, from first-year programming to software engineering.',
    courses: [
      { code: 'CSC108', name: 'Intro to Programming' },
      { code: 'CSC148', name: 'Intro to Computer Science' },
      { code: 'CSC207', name: 'Software Design' },
      { code: 'CSC236', name: 'Theory of Computation' },
      { code: 'CSC301', name: 'Software Engineering' },
      { code: 'CSC309', name: 'Programming on the Web' },
    ],
  },

  research: [
    {
      title: 'A Thematic Literature Review of Decolonization and Abolitionist Approaches in Computing Education',
      venue: 'SFU Educational Review',
      href: 'https://journals.lib.sfu.ca/index.php/sfuer/article/view/6689/5921',
    },
    {
      title: 'Critical algorithmic literacy',
      venue: 'Open-access eBook and learning modules for first-year CS students',
    },
  ],

  leadership: [
    {
      role: 'Program Ambassador',
      org: 'Waterloo MDSAI',
      text: 'Liaison between the program and its students. I plan technical workshops, networking events and industry panels, mentor students through co-op and WaterlooWorks, and present the program at recruitment events.',
    },
    {
      role: 'Technical Associate',
      org: 'Google Developer Student Club',
      text: 'Designed and ran technical workshops on core CS concepts, growing attendance 32% year over year and the club’s following by 25%.',
    },
    {
      role: 'Technical Associate',
      org: 'UTM Robotics Club',
      text: 'Built and led hands-on robotics workshops for 20+ students, from theory to rapid prototyping.',
    },
  ],
}
