export type Count = { to: number; decimals?: number; prefix?: string; suffix?: string }
export type Metric = { label: string; text?: string; count?: Count }

export type Role = {
  role: string
  org: string
  period: string
  current?: boolean
  summary: string
  metrics: Metric[]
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
    linkedin: 'https://www.linkedin.com/in/sana-sarin-b7a5751a8',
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
    paragraphs: [
      "I'm an AI Engineer at H2 Analytics, building the geospatial intelligence layer that lets autonomous AI agents reason about terrain, proximity and travel time. Before that, I spent over two years shipping production iOS in real-money gaming, one of the most regulated corners of tech.",
      'So I work comfortably on both sides: solid software engineering, and AI that holds up in production.',
    ],
    facts: [
      { k: 'Now', v: 'AI Engineer · H2 Analytics' },
      { k: "Master's", v: 'Data Science & AI · Waterloo · 4.0 CGPA' },
      { k: "Bachelor's", v: 'Computer Science · U of T · 3.8 CGPA, High Distinction' },
      { k: 'Beyond code', v: 'TA for 6 CS courses · Program Ambassador' },
    ],
  },

  experience: [
    {
      role: 'AI Engineer',
      org: 'H2 Analytics',
      period: 'May 2026 – Present',
      current: true,
      summary:
        'Building the geospatial layer that lets AI agents reason about the physical world: an MCP spatial toolset for domain-scoped sub-agents and a DuckDB + COG ingestion service.',
      metrics: [
        { text: '7TB → 500GB', label: 'global map data, sliced' },
        { count: { to: 87, suffix: '%' }, label: 'map noise filtered' },
        { count: { to: 3, suffix: 'ms' }, label: 'raster lookups' },
      ],
    },
    {
      role: 'Software Engineer (iOS / Product Engineering)',
      org: "Bally's Interactive",
      period: 'Sept 2024 – Sept 2025',
      summary:
        'Reusable SwiftUI components and client–server geolocation integrations for a North American real-money gaming platform.',
      metrics: [
        { count: { to: 25, prefix: '+', suffix: '%' }, label: 'geolocation reliability' },
        { count: { to: 30, prefix: '−', suffix: '%' }, label: 'duplicated UI code' },
      ],
    },
    {
      role: 'Software Engineer Intern (iOS)',
      org: 'Gamesys',
      period: 'May 2023 – Sept 2024',
      summary: 'Real-time, state-driven iOS features on live services, shipped across brands and regulated regions.',
      metrics: [
        { count: { to: 35, prefix: '−', suffix: '%' }, label: 'production defects' },
        { count: { to: 0 }, label: 'production incidents' },
        { count: { to: 3 }, label: 'regulated regions' },
      ],
    },
    {
      role: 'Machine Learning Engineer',
      org: 'University of Toronto',
      period: 'May 2023 – Sept 2023',
      summary: 'A scalable LiDAR pipeline that detects urban tree canopies from point-cloud data.',
      metrics: [{ count: { to: 88.6, decimals: 1, suffix: '%' }, label: 'accuracy over 1 km²' }],
    },
  ] satisfies Role[],

  recommendation: {
    quote: { lead: 'Among the best I have worked with,', emphasis: 'at any level.' },
    support: 'Since May we have treated her as an engineer, not as a student.',
    stats: [
      { count: { to: 78 }, label: 'pull requests merged' },
      { count: { to: 150, suffix: '+' }, label: 'pull requests reviewed' },
      { count: { to: 10, suffix: '×' }, label: 'less data read per search' },
    ] satisfies Metric[],
    author: 'Adam Schulte',
    title: 'Intermediate Developer, AI Team · H2 Analytics',
    context: 'From his letter recommending me for Co-op Student of the Year 2026',
  },

  stack: [
    { group: 'AI & ML', items: ['PyTorch', 'Hugging Face', 'LangChain', 'MCP', 'LLM agents', 'LoRA fine-tuning', 'scikit-learn', 'SHAP · Captum'] },
    { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Swift', 'Java', 'C / C++'] },
    { group: 'Backend', items: ['NestJS', 'Node.js', 'Django', 'REST APIs', 'Microservices'] },
    { group: 'Frontend & Mobile', items: ['React', 'Vue 3', 'SwiftUI', 'iOS', 'HTML · CSS'] },
    { group: 'Data & Geospatial', items: ['PostgreSQL', 'PostGIS', 'DuckDB', 'GDAL', 'GeoParquet', 'COGs', 'QGIS'] },
    { group: 'Infra & Practice', items: ['Docker', 'Git', 'CI/CD', 'AWS S3', 'Unit & integration testing', 'Code review'] },
  ],

  projects: [
    {
      title: 'Demystifying the Black Box',
      kicker: 'Explainable AI · Healthcare',
      period: '2026',
      blurb:
        'An attention-based model that classifies heartbeats, then audits whether its explanations are plausible to a cardiologist and faithful to the model.',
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
      blurb: 'LoRA and digit folding to read sentiment in financial text, using far less GPU memory than full fine-tuning.',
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
      blurb: 'Finds reviews whose star rating contradicts what the reviewer actually wrote.',
      metrics: [
        { count: { to: 28, prefix: '+', suffix: '%' }, label: 'classification accuracy' },
        { count: { to: 42, suffix: 'K' }, label: 'reviews analysed' },
      ],
      stack: ['Python', 'scikit-learn', 'PyTorch', 'DistilBERT'],
      href: `${GH}/Sentiment-Analysis`,
    },
  ] satisfies Project[],

  research: [
    {
      title: 'A Thematic Literature Review of Decolonization and Abolitionist Approaches in Computing Education',
      venue: 'SFU Educational Review',
      href: 'https://journals.lib.sfu.ca/index.php/sfuer/article/view/6689/5921',
    },
  ],
}
