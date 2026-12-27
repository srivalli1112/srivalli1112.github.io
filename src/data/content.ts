// ─────────────────────────────────────────────────────────────
// EDIT ME: every fact on the site lives in this file.
// Change text here; the pages update automatically.
// Anything marked `pending: true` shows as "To be added".
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Srivalli Akella',
  headline: "I'm a Purdue Computer Engineering sophomore who likes the layer underneath: how chips are made, how they're laid out, and how AI actually runs on them.",
  intro:
    "For almost a year I kept asking whether I should build software or hardware. Going down rabbit holes on GPUs, semiconductors and HPC changed the question. It isn't software vs. hardware; it's how the whole computing stack fits together, from semiconductor manufacturing up to AI frameworks. I want to understand it deeply enough to know where I can make an impact.",
  secondary: 'From making chipmaking smarter to understanding how AI runs faster on hardware.',
  email: 'akella10@purdue.edu',
  linkedin: 'https://linkedin.com/in/srivalli-akella-8b8b60214',
  github: 'https://github.com/srivalli1112',
  // Add your résumé PDF to /public and set this to 'resume.pdf' to show a Résumé link.
  resume: 'media/Srivalli_Akella_Resume.pdf' as string,
  records: 'https://drive.google.com/drive/folders/1PhfJSdIAIEVH-N-QuR8Z_8aiOk2EgXkh', // certificates and photos (Google Drive)
  // Put a photo of yourself in /public (e.g. photo.jpg) and set this to 'photo.jpg' to show it in the arch on the home page.
  photo: 'photo.webp' as string,
}

export const education = {
  school: 'Purdue University',
  place: 'West Lafayette, Indiana',
  degree: 'B.S. Computer Engineering',
  standing: 'Sophomore',
  concentrations: ['AI/ML', 'Microelectronics and Semiconductors'],
  honors: "Dean's List and Semester Honors, Fall 2025",
}

export const focuses = [
  {
    id: 'semi',
    title: 'Semiconductor Systems',
    line: 'Making semiconductor manufacturing smarter.',
    points: ['Inspection and defect detection', 'Process automation', 'Predictive maintenance', 'Non-destructive metrology', 'Semiconductor packaging'],
    projects: ['thinfilm', 'intel', 'cobots', 'pesticide'],
  },
  {
    id: 'ai',
    title: 'AI Hardware & HPC',
    line: 'Making AI run faster on chips.',
    points: ['GPU computing', 'Parallel programming', 'Computer architecture', 'AI acceleration', 'Compiler and scheduling systems', 'Hardware-software co-design'],
    projects: ['atalla', 'routeedge'],
  },
] as const

export type Category = 'AI/ML & Computer Vision' | 'AI Hardware & HPC' | 'Semiconductor Systems' | 'Embedded Systems' | 'Engineering Research'
export const categories: Category[] = ['AI/ML & Computer Vision', 'AI Hardware & HPC', 'Semiconductor Systems', 'Embedded Systems', 'Engineering Research']

export type Project = {
  id: string
  title: string
  context: string // organization / event
  categories: Category[]
  summary: string
  problem: string
  contribution: string[]
  tools: string[]
  outcome?: string // only verified outcomes
  plate: 'atalla' | 'routeedge' | 'pesticide' | 'thinfilm' | 'snr' | 'intel' | 'radar' | 'cobots'
  cover: string // image id from public/art (my moodboard), chosen to match the project's mood
  link?: string // only real links
}

export const projects: Project[] = [
  {
    id: 'atalla',
    title: 'Atalla Multi-Tiling',
    context: 'Purdue SoCET · AI Hardware team',
    categories: ['AI Hardware & HPC'],
    summary: 'Multi-tiling software for Atalla, a custom AI accelerator chip: splitting AI workloads across cores so data stays on-chip.',
    problem:
      'AI models are too large to run on a single accelerator core, and every trip to off-chip memory (DRAM) costs time and energy. Multi-tiling cuts a model\'s work into tiles, assigns them to cores, and schedules them so the data each core needs is reused on-chip instead of fetched again.',
    contribution: [
      'Work on the multi-tiling software team: how AI workloads are split across accelerator cores',
      'Compiler and scheduling side of hardware-software co-design, aimed at on-chip data reuse and less DRAM traffic',
      'RTL simulation in Questa',
    ],
    tools: ['Computer architecture', 'Compilers', 'SystemVerilog', 'Questa'],
    outcome: 'In progress, Fall 2026',
    plate: 'atalla',
    cover: '13',
  },
  {
    id: 'routeedge',
    title: 'RouteEdge',
    context: 'Purdue Institute of CHIPS and AI Hackathon',
    categories: ['AI Hardware & HPC', 'AI/ML & Computer Vision'],
    summary: 'A hardware-aware edge/cloud AI runtime that decides, per request, where an AI workload should run.',
    problem:
      'Running every AI request on a small edge device is slow; sending every request to a GPU server costs energy and depends on the network. The right place to run depends on conditions that change.',
    contribution: [
      'Co-built a runtime that routes an LLM (Qwen2.5-0.5B) and computer-vision workloads between a Raspberry Pi and an RTX 3050 GPU server',
      'Routing decisions based on latency, energy and network conditions',
    ],
    tools: ['Qwen2.5-0.5B', 'Raspberry Pi', 'RTX 3050', 'Computer vision', 'Python'],
    outcome: 'Finalist',
    plate: 'routeedge',
    cover: '30',
  },
  {
    id: 'pesticide',
    title: 'Hyperspectral Pesticide Detection',
    context: 'CREST, BITS Pilani Hyderabad · Summer 2026',
    categories: ['AI/ML & Computer Vision', 'Engineering Research'],
    summary: 'Using hyperspectral reflectance and machine learning to detect pesticide residue on crops without destroying the sample.',
    problem: 'Checking produce for pesticide residue usually means destructive lab testing.',
    contribution: [
      'End-to-end pipeline: reflectance calibration, ROI extraction, SNV and MSC, Savitzky–Golay filtering and derivatives, feature engineering',
      'PCA and wavelength selection with CARS, SPA, UVE and LAR',
      'SVM, Random Forest, KNN and XGBoost with group-aware cross-validation',
      'Entropy-weighted ensemble for reduced-band, lower-cost inference',
    ],
    tools: ['Python', 'scikit-learn', 'XGBoost', 'NumPy', 'SciPy', 'PCA'],
    plate: 'pesticide',
    cover: '20',
  },
  {
    id: 'thinfilm',
    title: 'Thin-Film Defect Analysis',
    context: 'CREST, BITS Pilani Hyderabad · Summer 2026',
    categories: ['Semiconductor Systems', 'AI/ML & Computer Vision', 'Engineering Research'],
    summary: 'Hyperspectral imaging and unsupervised learning to localize defects in semiconductor thin films.',
    problem: 'Inspecting large semiconductor thin films for defects is slow and often destructive.',
    contribution: [
      'Radiometric calibration and spectral preprocessing',
      'PCA, unsupervised anomaly detection, clustering and spatial mapping',
      'Defect localization toward non-destructive metrology',
    ],
    tools: ['Python', 'PCA', 'Clustering', 'Anomaly detection', 'Spectroscopy'],
    plate: 'thinfilm',
    cover: '34',
  },
  {
    id: 'snr',
    title: 'Accelerometer SNR Analysis',
    context: 'Society of Women Engineers × Caterpillar Inc. · 2026',
    categories: ['Engineering Research'],
    summary: 'A MATLAB FFT pipeline for vibration analysis, harmonic frequency binning and noise propagation.',
    problem: 'Validating accelerometer data by hand is slow, and noise grows as acceleration is integrated into velocity and displacement.',
    contribution: [
      'MATLAB FFT pipeline with automated data validation',
      'Harmonic frequency binning and velocity-domain vibration analysis aligned with ISO 10816',
      'Studied noise propagation from acceleration to velocity to displacement',
    ],
    tools: ['MATLAB', 'FFT', 'Signal processing', 'ISO 10816'],
    plate: 'snr',
    cover: '58',
  },
  {
    id: 'intel',
    title: 'Intel × ASU Semiconductor Student Challenge',
    context: 'Intel × Arizona State University',
    categories: ['Semiconductor Systems'],
    summary: 'A predictive model for polymer thickness non-uniformity in semiconductor packaging.',
    problem: 'Uneven polymer thickness in semiconductor packaging affects yield.',
    contribution: ['MATLAB predictive model using volume-conservation analysis', 'Dummy-fill optimization strategies'],
    tools: ['MATLAB', 'Modeling', 'Semiconductor packaging'],
    outcome: 'Top 10 of 150 teams',
    plate: 'intel',
    cover: '9',
  },
  {
    id: 'starkhacks',
    title: 'ESP32-S3 Wi-Fi Mapping Wearable',
    context: 'StarkHacks hardware hackathon',
    categories: ['Embedded Systems'],
    summary: 'A wearable that scans Wi-Fi in real time and maps signal strength by location.',
    problem: 'Wi-Fi coverage is invisible until you stand in a dead spot.',
    contribution: [
      'Real-time Wi-Fi scanning on an ESP32-S3',
      'GPS/RSSI geospatial mapping',
      'State-machine firmware, SPI display, radar-style visualization',
    ],
    tools: ['ESP32-S3', 'Embedded C', 'SPI', 'GPS'],
    plate: 'radar',
    cover: '54',
  },
  {
    id: 'cobots',
    title: 'Cobots in the Semiconductor Industry',
    context: 'Purdue Undergraduate Research Conference · Spring 2026',
    categories: ['Semiconductor Systems', 'Engineering Research'],
    summary: 'A research poster on collaborative robots and AI-driven predictive maintenance in semiconductor cleanrooms.',
    problem: 'Cleanroom fabs lose time and yield to unplanned equipment downtime.',
    contribution: ['Researched AI-driven predictive maintenance', 'Collaborative-robot integration in cleanroom fabs', 'Presented as a research poster'],
    tools: ['Research', 'Predictive maintenance', 'Robotics', 'Semiconductor manufacturing'],
    outcome: 'Poster presented, Spring 2026',
    plate: 'cobots',
    cover: '15',
  },
]

export type Role = {
  org: string
  role: string
  dates: string
  start: string // year shown in the timeline margin
  context: string
  contribution: string[]
  tools?: string[]
  outcome?: string
  note?: string
}

export const experience: Role[] = [
  {
    org: 'Purdue SoCET',
    role: 'AI Hardware Team',
    dates: 'Sep 2026 – Present',
    start: '2026',
    context: 'Atalla, a custom AI accelerator chip, built by Purdue\'s System-on-Chip Extension Technologies program.',
    contribution: ['Multi-tiling software: splitting AI models across accelerator cores', 'Keeping data on-chip and reducing DRAM traffic', 'Compiler and scheduling aspects of hardware-software co-design', 'RTL simulation in Questa'],
    tools: ['Computer architecture', 'Compilers', 'SystemVerilog', 'RTL simulation'],
  },
  {
    org: 'Purdue College of Engineering',
    role: 'Undergraduate Teaching Assistant, ENGR 13100',
    dates: 'Sep 2026 – Present',
    start: '2026',
    context: 'First-year engineering design and computing.',
    contribution: ['Lead first-year engineering labs', 'Support engineering design activities', 'MATLAB data analysis and programming help, and debugging support', 'Team-dynamics coaching with CATME', 'Project feedback'],
  },
  {
    org: 'Purdue Engineering Student Success',
    role: 'Shreve ESC Peer Tutor',
    dates: 'Sep 2026 – Present',
    start: '2026',
    context: 'Evening academic support in Shreve Hall.',
    contribution: ['Peer tutoring, helping students work through academic concepts'],
  },
  {
    org: 'CREST, BITS Pilani Hyderabad',
    role: 'Summer Research Intern',
    dates: 'Jun – Jul 2026',
    start: '2026',
    context: 'Two hyperspectral imaging research directions.',
    contribution: ['Hyperspectral pesticide detection on crops: preprocessing, wavelength selection, ML models, group-aware validation, reduced-band ensemble', 'Hyperspectral thin-film defect analysis: calibration, PCA, anomaly detection, clustering and spatial mapping'],
    tools: ['Python', 'scikit-learn', 'XGBoost', 'PCA'],
  },
  {
    org: 'Society of Women Engineers × Caterpillar Inc.',
    role: 'Engineering Analysis Project',
    dates: '2026',
    start: '2026',
    context: 'A technical project through SWE Technical Solutions, not employment at Caterpillar.',
    contribution: ['MATLAB accelerometer SNR analysis tool: FFT pipeline, automated validation, harmonic binning, ISO 10816-aligned vibration analysis'],
    tools: ['MATLAB', 'FFT'],
  },
  {
    org: 'Vishnu Venture Accelerator / Vishnu Foundation TBI',
    role: 'Research Intern',
    dates: 'Dec 2022 – Jul 2024',
    start: '2022',
    context: 'Early-stage prototype development at an incubator.',
    contribution: ['Research and simulation models', 'Arduino prototyping and software interface development', 'Contributions to IP drafting and IEEE publications'],
    tools: ['Arduino', 'Simulation', 'Research'],
    outcome: 'UK Registered Design No. 6332718, "Design of AI Driven Smart Garment for Early Detection of Breast Cancer," granted December 19, 2023, co-registered with Dr. Kaushik Krishna Mohan.',
  },
]

export const research = {
  items: ['pesticide', 'thinfilm', 'cobots'],
  presentations: [
    { term: 'Spring 2026', title: 'Cobots in the Semiconductor Industry', venue: 'Purdue Undergraduate Research Conference', pending: false },
    { term: 'Summer 2026', title: 'Presentation title to be added', venue: 'Purdue Undergraduate Research Conference', pending: true },
    { term: 'Fall 2026', title: 'Presentation title to be added', venue: 'Purdue Undergraduate Research Conference', pending: true },
  ],
}

export const hackathons: { name: string; what: string; detail?: string; result?: string; project?: string }[] = [
  { name: 'Purdue Institute of CHIPS and AI Hackathon', what: 'RouteEdge', detail: 'A hardware-aware edge/cloud AI runtime that routes an LLM and computer-vision workloads between a Raspberry Pi and an RTX 3050 GPU server, based on latency, energy and network conditions.', result: 'Finalist', project: 'routeedge' },
  { name: 'StarkHacks', what: 'ESP32-S3 Wi-Fi mapping wearable', detail: 'A hardware hackathon build: real-time Wi-Fi scanning, GPS/RSSI geospatial mapping, state-machine firmware and an SPI radar-style display.', project: 'starkhacks' },
  { name: 'Intel × ASU Semiconductor Student Challenge', what: 'Polymer thickness model for semiconductor packaging', detail: 'A MATLAB predictive model for polymer thickness non-uniformity, using volume-conservation analysis and dummy-fill optimization.', result: 'Top 10 of 150 teams', project: 'intel' },
  { name: 'ACIC Ideathon · Smart India Hackathon 2022', what: 'AI-driven smart garment for early breast-cancer detection', detail: 'Later developed at Vishnu Foundation TBI and registered as UK Registered Design No. 6332718.' },
  { name: 'MSME Green Hackathon 2022', what: 'AI and IoT Smart Hybrid Model for Sustainable Secured Green Energy', detail: 'A smart-grid model covering smart meters, renewable integration, demand management and grid security.' },
  { name: 'Toycathon 2021', what: 'Re"New" Game, team Tech Buds', detail: 'A board game that teaches renewable versus conventional energy, including prosumers who sell solar power back to the grid.' },
  { name: 'Agri Hackathon', what: 'IoT precision farming', detail: 'Soil-moisture, temperature and light sensing to prevent over- and under-irrigation.' },
  { name: 'CBSE Science Exhibition', what: 'Science exhibition entry' },
  { name: 'Young Scientist India / SpaceKidz', what: 'Young Scientist India programme' },
]

export const upcoming = [
  { name: 'Microscopy Challenge', note: 'Details to be added' },
  { name: 'SPARK Challenge', note: 'Details to be added' },
]

export const leadership = [
  { role: 'Vice President', org: 'Purdue High-Performance Computing Club', dates: 'Oct 2026 – Present', note: 'Helped launch the club. Recruitment and project development in GPU computing, computer architecture, digital design and AI hardware.' },
  { role: 'Engagement Director', org: 'Purdue Student Government', dates: 'Aug 2025 – Feb 2026', note: '' },
  { role: 'Founder & President', org: 'The Money Talkies', dates: 'Feb 2022 – Sep 2024', note: 'A financial-literacy club in Hyderabad.' },
  { role: 'Technical Solutions member', org: 'Society of Women Engineers', dates: 'Jan 2026 – Present', note: '' },
  { role: 'Role to be added', org: 'Purdue WIE Mentors & Mentees', dates: '', note: '', pending: true },
  { role: 'Debate Officer', org: 'Online Model United Nations', dates: '2022', note: '' },
  { role: 'Volunteer', org: 'End Now Foundation · Sreenidhi Cancer Foundation', dates: '', note: '' },
] as { role: string; org: string; dates: string; note: string; pending?: boolean }[]

export const skills: Record<string, string[]> = {
  'AI/ML': ['Python', 'Machine learning', 'Computer vision', 'Hyperspectral imaging', 'PyTorch', 'Keras', 'scikit-learn', 'XGBoost', 'OpenCV'],
  'HPC & GPU': ['CUDA C/C++ (learning)', 'Parallel computing', 'GPU acceleration', 'Computer architecture'],
  'Digital design': ['SystemVerilog', 'Questa RTL simulation', 'Compilers', 'Hardware-software co-design'],
  Semiconductors: ['Thin-film defect analysis', 'Packaging analysis', 'Hyperspectral metrology', 'Predictive maintenance'],
  Programming: ['C', 'Python', 'Embedded C', 'Assembly', 'MATLAB', 'SQL', 'Flask', 'Web scraping'],
  Embedded: ['Arduino', 'ESP32', 'Raspberry Pi', 'KiCad', 'PCB design'],
}

export const contributeTo = [
  'AI/ML and computer vision',
  'Data analysis and MATLAB engineering tools',
  'Embedded systems and IoT prototyping',
  'GPU computing and parallel programming',
  'Hardware-software integration',
  'Technical research and documentation',
]

export const books = [
  { title: 'Computer Systems: A Programmer\'s Perspective', authors: 'Bryant & O\'Hallaron', short: 'CS:APP' },
  { title: 'Programming Massively Parallel Processors', authors: 'Hwu, Kirk & El Hajj', short: 'PMPP' },
  { title: 'Dive into Deep Learning', authors: 'Zhang, Lipton, Li & Smola', short: 'D2L' },
]

export const courses = [
  { code: 'DS 221', title: 'Title to be added', pending: true },
  { code: 'DS 295', title: 'Title to be added', pending: true },
  { code: 'Semiconductor 101', title: 'Fabrication · Purdue, UT Austin & Intel' },
  { code: 'Semiconductor 101', title: 'Memory · Purdue & SanDisk' },
  { code: 'Semiconductor 101', title: 'Design · Purdue & Synopsys' },
  { code: 'CITI', title: 'Responsible Conduct of Research' },
] as { code: string; title: string; pending?: boolean }[]

export const pendingProjects = ['2K7: details to be added', 'Personal project: details to be added']

// ─── My moodboard (public/art). Saved from Pinterest; the artwork belongs to its original creators. ───
export const art = {
  hero: ['33', '6', '17', '38', '23'], // the slow image sequence behind the homepage headline
  focus: { semi: '34', ai: '36' },
  // the print behind each page (Home, About, Work …)
  pageBg: { home: '33', about: '9', books: '15', hackathons: '17', leadership: '23', projects: '13', misc: '6', contact: '38' } as Record<string, string>,
  about: '50',
  border: '58',
  board: ['6', '9', '10', '13', '14', '15', '17', '18', '19', '20', '23', '24', '25', '26', '30', '31', '32', '33', '34', '35', '36', '37', '38', '39', '42', '43', '47', '49', '54', '58', 'w1', 'w2'],
}
export const artSrc = (id: string, size: 'cover' | 'thumb' = 'cover') => `art/${size}/${id}.webp`

// ─── Headline stats (verified only) ───
export const stats = [
  { value: 'Top 10', label: 'of 150 teams, Intel × ASU Semiconductor Student Challenge' },
  { value: 'Finalist', label: 'Purdue Institute of CHIPS and AI Hackathon (RouteEdge)' },
  { value: '1', label: 'UK Registered Design, AI-driven smart garment' },
  { value: "Dean's List", label: 'and Semester Honors, Fall 2025' },
]

// ─── "Ask me" cards. Replace the placeholder answers with your own words. ───
export const questions: { q: string; a: string; pending?: boolean }[] = [
  { q: 'Why semiconductors?', a: 'Placeholder: my answer is coming soon.', pending: true },
  { q: 'What is a registered design?', a: 'A UK Registered Design protects how a product looks. Mine, No. 6332718, covers the design of an AI-driven smart garment for early detection of breast cancer, granted in December 2023.' },
  { q: 'Why Indian prints?', a: 'Placeholder: my answer is coming soon.', pending: true },
]

// ─── Art modes: the print behind the whole site. Visitors switch between them in the header. ───
export const modes = [
  { id: 'ajrakh', name: 'Ajrakh', bg: '33', note: 'Block-printed resist textile from Kutch and Sindh' },
  { id: 'pattachitra', name: 'Pattachitra', bg: '53', note: 'Cloth-scroll painting from Odisha' },
  { id: 'warli', name: 'Warli', bg: '55', note: 'Tribal wall painting from Maharashtra' },
  { id: 'madhubani', name: 'Madhubani', bg: '57', note: 'Mithila painting from Bihar' },
  { id: 'pichwai', name: 'Pichwai', bg: '50', note: 'Temple-hanging painting from Nathdwara' },
  { id: 'kalamkari', name: 'Kalamkari', bg: '44', note: 'Pen-drawn textile art from Andhra Pradesh' },
  { id: 'bandhani', name: 'Bandhani', bg: 'bandhani', note: 'Tie-dye from Gujarat and Rajasthan (my own drawing)' },
  { id: 'mughal', name: 'Mughal Buti', bg: '6', note: 'Flowering plants in a lattice, after Mughal floral design' },
  { id: 'indigo', name: 'Indigo', bg: '37', note: 'Indigo block print with rosettes' },
  { id: 'chintz', name: 'Chintz', bg: '45', note: 'Hand-painted floral cloth with peacocks' },
  { id: 'treeoflife', name: 'Tree of Life', bg: '46', note: 'The tree-of-life motif from Indian painted textiles' },
  { id: 'hathi', name: 'Hathi', bg: '27', note: 'Indigo elephant block print on cream' },
  { id: 'mirror', name: 'Mirror Work', bg: '28', note: 'Shisha embroidery from Kutch' },
  { id: 'sanganeri', name: 'Sanganeri', bg: '17', note: 'Red and white floral block print from Sanganer, Rajasthan' },
  { id: 'mandana', name: 'Mandana', bg: '54', note: 'White-on-red folk floor art from Rajasthan' },
  { id: 'lotus', name: 'Lotus', bg: '49', note: 'Pink lotus vine on white' },
  { id: 'kairi', name: 'Kairi', bg: 'kairi', note: 'Paisley, the mango motif' },
] as const
export type ModeId = (typeof modes)[number]['id']

// ─── Home page sections (one long scroll). Placeholder text marked pending: true. ───
export type Entry = { title: string; sub?: string; detail?: string; items?: string[]; pending?: boolean; media?: Media; video?: { src: string; poster: string; label: string }; links?: { label: string; href: string }[] }
export const PLACEHOLDER = 'Details coming soon.'
export const sections: Record<'experience' | 'hackathons' | 'leadership' | 'honors' | 'projects' | 'learning', { title: string; entries: Entry[] }> = {
  experience: { title: 'Experience', entries: [
    { title: 'SWE × Caterpillar SNR Ratio Study', sub: 'Society of Women Engineers × Caterpillar Inc.', detail: PLACEHOLDER, pending: true },
    { title: 'CREST Summer Research Intern', sub: 'BITS Pilani, Hyderabad', detail: PLACEHOLDER, pending: true },
    { title: 'Undergraduate Research Conference Presentations', sub: 'Purdue University', items: ['Spring 2026', 'Summer 2026', 'Fall 2026'], detail: PLACEHOLDER, pending: true },
  ] },
  hackathons: { title: 'Hackathons', entries: [
    { title: 'RouteEdge', detail: PLACEHOLDER, pending: true },
    { title: 'StarkHacks', detail: PLACEHOLDER, pending: true },
    { title: 'Smart Garment', items: ['ACIC Ideathon', 'Smart India Hackathon'], detail: PLACEHOLDER, pending: true },
    { title: 'MSME Green Hackathon', detail: PLACEHOLDER, pending: true },
    { title: 'Toycathon', detail: PLACEHOLDER, pending: true },
  ] },
  leadership: { title: 'Leadership', entries: [
    { title: 'The Money Talkies', detail: PLACEHOLDER, pending: true },
    { title: 'Purdue Student Government', detail: PLACEHOLDER, pending: true },
    { title: 'Women in Engineering Mentors & Mentees', detail: PLACEHOLDER, pending: true },
    { title: 'Undergraduate Peer Mentor, ENGR 131', detail: PLACEHOLDER, pending: true },
  ] },
  honors: { title: 'Honors & more', entries: [
    { title: "Dean's List and Semester Honors", sub: 'Purdue University · Fall 2025', media: { src: 'media/cert-deans-list.webp', alt: 'Purdue College of Engineering certificate: Srivalli Akella has attained Dean\'s List and Semester Honors for the Fall 2025 semester', caption: 'Dean’s List certificate' } },
    { title: 'UK Registered Design (patent) No. 6332718', sub: 'UK Intellectual Property Office · Granted 19 Dec 2023',
      detail: 'Design of AI Driven Smart Garment for Early Detection of Breast Cancer, registered to Akella Srivalli and Dr. Kaushik Krishna Mohan.',
      media: { src: 'media/cert-uk-design.webp', alt: 'UK Intellectual Property Office certificate of registration for design number 6332718, granted 19 December 2023, Design of AI Driven Smart Garment for Early Detection of Breast Cancer, registered to Akella Srivalli and Dr. Kaushik Krishna Mohan', caption: 'Certificate of Registration' } },
    { title: 'Semiconductor Memory 101', sub: 'Semiconductors@Purdue with SanDisk · Feb 2026', media: { src: 'media/cert-memory.webp', alt: 'Certificate of completion: Semiconductor Memory 101, Purdue University and SanDisk', caption: 'Certificate' } },
    { title: 'Semiconductor Design 101', sub: 'Semiconductors@Purdue with Synopsys · Feb 2026', media: { src: 'media/cert-design.webp', alt: 'Certificate of completion: Semiconductor Design 101, Purdue University and Synopsys', caption: 'Certificate' } },
    { title: 'Semiconductor Fabrication 101', sub: 'Semiconductors@Purdue with UT Austin and Intel · Jan 2026', media: { src: 'media/cert-fab.webp', alt: 'Certificate of completion: Semiconductor Fabrication 101, Purdue University, UT Austin and Intel', caption: 'Certificate' } },
    { title: 'Responsible Conduct of Research (RCR), Undergraduate', sub: 'CITI Program · 19 Feb 2026 · Record ID 75472000', media: { src: 'media/cert-rcr.webp', alt: 'CITI Program certificate: Srivalli Akella completed Responsible Conduct of Research (RCR) Training, Undergraduate Course, 19 February 2026, under requirements set by Purdue University', caption: 'Certificate' }, links: [{ label: 'Verify', href: 'https://www.citiprogram.org/verify/?w806bfa35-f90d-46f9-b323-142b2e8c04d9-75472000' }] },
    { title: 'Claude Academy: Building with the Claude API', sub: 'Anthropic · 22 Oct 2026', media: { src: 'media/cert-claude-api.webp', alt: 'Claude Academy course completion badge: Building with the Claude API, presented to Srivalli, issued October 22, 2026', caption: 'Completion badge' }, links: [{ label: 'Verify', href: 'https://academy.claude.com/verify/628f29c1d91a0e82c2a87e83aebea482' }] },
    { title: 'Claude Academy: AI Fluency, Framework and Foundations', sub: 'Anthropic · 21 Oct 2026', media: { src: 'media/cert-claude-fluency.webp', alt: 'Claude Academy course completion badge: AI Fluency, Framework and foundations, presented to Srivalli, issued October 21, 2026', caption: 'Completion badge' }, links: [{ label: 'Verify', href: 'https://academy.claude.com/verify/e91a6c99cb8c0ea566bb9c8f00e9b063' }] },
  ] },
  projects: { title: 'Projects', entries: [
    { title: '2K7 Final Project', detail: PLACEHOLDER, pending: true },
    { title: 'OhmNet: a neural network built from resistors', sub: 'Personal project · ECE Spark Challenge 2026',
      detail: 'A one-layer neural network where the weighted voting happens in analog: lit pixels drive 100 kΩ resistors, Kirchhoff sums the currents at an op-amp node, and an MCP3008 ADC reads the answer for an FPGA. The FPGA also runs a digital twin that counts pixels for the exact score, and both agree on X, O and +. The explainer covers why compute-in-memory matters, IBM’s analog AI chips, OhmNet’s limits, and v2 with digital potentiometers so the board can train itself.',
      items: ['Analog compute-in-memory', 'Op-amps', 'MCP3008 ADC', 'FPGA', 'Digital twin'],
      video: { src: 'media/ohmnet.mp4', poster: 'media/ohmnet-poster.webp', label: 'OhmNet explainer video, 12 minutes' } },
    { title: 'ENGR 132 Cruise Auto', detail: PLACEHOLDER, pending: true },
  ] },
  learning: { title: 'Courses & learning', entries: [
    { title: "Computer Systems: A Programmer's Perspective (CS:APP)", detail: PLACEHOLDER, pending: true },
    { title: 'Dive into Deep Learning', detail: PLACEHOLDER, pending: true },
    { title: 'DS 221', detail: PLACEHOLDER, pending: true },
    { title: 'DS 295', detail: PLACEHOLDER, pending: true },
    { title: 'Nand to Tetris learning', detail: PLACEHOLDER, pending: true },
    { title: 'UVM guide', detail: PLACEHOLDER, pending: true },
  ] },
}

/* ── The two main chapters (Semiconductor Systems · AI Hardware & HPC) ──
   Everything here comes from Srivalli's own posts, certificates and posters. */
export type Media = { src: string; alt: string; caption?: string; wide?: boolean; fit?: 'cover' | 'contain' }
export type Story = {
  id: string
  kicker: string          // small label above the title, e.g. "Course series · 2026"
  title: string
  body: string[]          // short paragraphs
  points?: string[]
  parts?: { name: string; by: string; when: string; text: string; cert: Media }[]
  groups?: { name: string; points: string[] }[]                       // e.g. two projects inside one internship
  timeline?: { when: string; title: string; text: string; link?: { label: string; href: string }; media?: Media }[]
  media?: Media[]
  tags?: string[]
  links?: { label: string; href: string }[]
  people?: string
  pending?: string        // placeholder line for details still to come
  flip?: string           // id of a note in `notes` to preview page by page right under the description
}
export type Chapter = { id: 'semiconductors' | 'ai-hpc'; n: number; title: string; line: string; intro: string; stories: Story[] }

export const chapters: Chapter[] = [
  {
    id: 'semiconductors',
    n: 1,
    title: 'Semiconductor Systems',
    line: 'Making semiconductor manufacturing smarter.',
    intro: 'I started with courses on how chips are designed, stored and made. Then I put that to work on a packaging problem from Intel, a research review on robots in fabs, and an imaging pipeline that looks for defects in thin films.',
    stories: [
      {
        id: 'semi-101',
        kicker: 'Course series · Jan – Feb 2026',
        title: 'Semiconductor 101: Memory, Design and Fabrication',
        body: ['Three courses from Purdue and its industry partners, taught by Professor Muhammad Mustafa Hussain. They were detailed and rigorous, and as a freshman many ideas were hard to grasp at first. That push beyond my comfort zone is what made them worth it.'],
        parts: [
          {
            name: 'Semiconductor Memory 101', by: 'Purdue × SanDisk', when: 'February 2026',
            text: 'From device physics to NAND flash: memory fundamentals and architecture, why NAND is hard to keep scaling, the trade-offs between reliability, endurance and performance, and where the industry is heading.',
            cert: { src: 'media/cert-memory.webp', alt: 'Certificate of completion: Semiconductor Memory 101, Purdue University and SanDisk, awarded to Srivalli Akella' },
          },
          {
            name: 'Semiconductor Design 101', by: 'Purdue × Synopsys', when: 'February 2026',
            text: 'An introduction to semiconductor design that made my interest in VLSI, EDA and hardware–software co-design much stronger.',
            cert: { src: 'media/cert-design.webp', alt: 'Certificate of completion: Semiconductor Design 101, Purdue University and Synopsys, awarded to Srivalli Akella' },
          },
          {
            name: 'Semiconductor Fabrication 101', by: 'Purdue × UT Austin × Intel', when: 'January 2026',
            text: 'How chips move from silicon to systems: fabrication, process integration and device physics, and how device-level basics connect to system-level impact.',
            cert: { src: 'media/cert-fab.webp', alt: 'Certificate of completion: Semiconductor Fabrication 101, Purdue University, University of Texas at Austin and Intel, awarded to Srivalli Akella' },
          },
        ],
      },
      {
        id: 'intel-asu',
        kicker: 'Intel × ASU Semiconductor Student Challenge · Top 10 of 150 · Apr 2026',
        title: 'Predicting polymer thickness in chip packaging',
        body: [
          'As chips get more complex, the polymer layer laminated over patterned copper does not settle evenly. That uneven surface can cause electrical failures and lower yield. Our team took on this problem with the Semiconductor Student Alliance, Purdue Chapter.',
          'We were picked as one of the final 10 teams to present, out of 150 submissions. I love technical presentations: practicing speaker notes, watching other teams present, guessing what the judges will ask.',
        ],
        points: [
          'Built a simulation-based model in MATLAB from volume-conservation equations.',
          'Analyzed how copper density and incoming polymer thickness drive surface variation.',
          'Proposed a dummy-fill strategy that evens out the surface without changing how the circuit works.',
        ],
        media: [
          { src: 'media/intel-fig-process.webp', alt: 'Diagram of polymer lamination: incoming polymer is pressed over copper lines and ends up thicker in some places than others', caption: 'Polymer lamination over copper' },
          { src: 'media/intel-fig-density.webp', alt: 'Cross-section and top-down maps showing low, mid and high copper density regions', caption: 'Copper density drives surface variation' },
          { src: 'media/intel-fig-dummy.webp', alt: 'Two layouts comparing allowed dummy copper fill with fill that would short circuit lines', caption: 'Allowed vs. disallowed dummy fill' },
        ],
        tags: ['MATLAB', 'Process modeling', 'Semiconductor packaging', 'Yield'],
        people: 'With Adithya Anand, Dana Laredo and Nanaka Murakami. Figures are from the challenge brief.',
      },
      {
        id: 'cobots',
        kicker: 'Research poster · Spring Undergraduate Research Conference · Apr 2026',
        title: 'Cobots in the Semiconductor Industry: Fundamentals and Future Aspects',
        body: [
          'Everyone told me automation is the future of every industry. In a fab it is a puzzle: cleanroom rules keep people off the production floor, yet the machines still need human expertise to stay healthy.',
          'My review pulled together how fabs maintain the collaborative robots that move wafers, assemble chips and run inspections. It covers mechanical wear, electrical degradation, and AI-driven predictive maintenance.',
        ],
        points: [
          'Mechanical: vibration and force monitoring, lubrication and actuator health.',
          'Electrical: motor current signature analysis, thermal imaging, PCB and ESD checks.',
          'AI and vision: predictive-maintenance platforms and vision-aided diagnostics.',
          'Where it goes next: most systems today are reactive. The future is unified frameworks and self-healing robots driven by adaptive AI.',
        ],
        media: [{ src: 'media/poster-cobots.webp', alt: 'Research poster: Cobots in Semiconductor Industry, Fundamentals and Future Aspects, by Srivalli Akella with Professor Vijay Gupta', caption: 'My poster', wide: true }],
        tags: ['Robotics', 'Predictive maintenance', 'Cleanroom automation'],
        people: 'Mentored by Professor Vijay Gupta, Purdue Office of Undergraduate Research.',
      },
      {
        id: 'crest',
        kicker: 'CREST Summer Research · Jun – Jul 2026',
        title: 'Hyperspectral imaging for semiconductor thin-film analysis',
        body: ['I worked on using hyperspectral imaging and AI to inspect semiconductor thin films without damaging them, across large areas.'],
        points: [
          'Built a hyperspectral analysis pipeline: radiometric calibration, spectral preprocessing, PCA and exploratory spectral analysis.',
          'Built an unsupervised anomaly-detection framework using PCA, clustering and spatial mapping to locate defects.',
          'Investigated AI-driven hyperspectral metrology for non-destructive thin-film characterization and large-area inspection.',
        ],
        tags: ['Hyperspectral imaging', 'PCA', 'Clustering', 'Anomaly detection', 'Metrology'],
        links: [{ label: 'Watch the video', href: 'https://www.youtube.com/watch?v=Nt0wWjHSWc8' }],
      },
    ],
  },
  {
    id: 'ai-hpc',
    n: 2,
    title: 'AI Hardware & HPC',
    line: 'Making AI run faster on chips.',
    intro: 'It started at a Purdue Hackers workshop, where I first heard the words “GPU” and “kernel.” That curiosity turned into a book, then a team designing a custom AI accelerator, a hackathon project and a club. It has been a whole journey.',
    stories: [
      {
        id: 'pmpp',
        kicker: 'Purdue Hackers workshop → self-study · Jul 2026',
        title: 'From a workshop to 36 hours with PMPP',
        body: [
          'My path into HPC began at a Purdue Hackers workshop, the first time I heard the words “GPU” and “kernel.” I wanted to know what was actually happening underneath, so I picked up Programming Massively Parallel Processors by David B. Kirk and Wen-mei W. Hwu.',
          '36 hours and a lot of The 1975 later, I had a notebook covering every chapter: CUDA, GPU architecture and parallel programming. It is not meant to replace the book; I hope it gets more people to read it.',
          'Working through it, I realized I did not want to learn HPC alone. I wanted to find people who get as excited about CUDA kernels and fast systems as I do. That is what led me to SoCET, to RouteEdge, and to helping start the HPC Club.',
        ],
        tags: ['CUDA', 'GPU architecture', 'Parallel programming'],
        flip: 'pmpp-notes',
      },
      {
        id: 'socet',
        kicker: 'Purdue SoCET · AI Hardware Researcher · Aug 2026 – Present',
        title: 'Atalla: a custom AI accelerator chip',
        body: [
          'I am an AI Hardware researcher in Purdue’s System-on-Chip Extension Technologies (SoCET) program, which is designing Atalla, a custom AI accelerator chip.',
          'I’m on the Multi-Tiling subteam, which works out how to split AI models across Atalla’s cores so data stays on-chip and slow trips to off-chip memory (DRAM) are cut. My part is mapping the general flow of the entire accelerator: how work moves through Atalla from end to end, so the team has one clear picture of the whole chip.',
        ],
        tags: ['Computer architecture', 'AI accelerators', 'Hardware–software co-design'],
      },
      {
        id: 'routeedge',
        kicker: 'Hackathon finalist · Purdue Institute of CHIPS and AI · Sep 2026',
        title: 'RouteEdge: where should an AI workload run?',
        body: [
          'At the Purdue Institute of CHIPS and AI Hackathon, Aiyan Alam, Sarathi Velmurugan and I built RouteEdge, a hardware-aware runtime that decides whether each AI job should run on an edge device or a GPU server. It was selected as a finalist.',
        ],
        tags: ['Edge AI', 'Raspberry Pi', 'GPU', 'LLM inference'],
        links: [{ label: 'Read the full story in Hackathons', href: '#hack-routeedge' }],
      },
      {
        id: 'hpc-club',
        kicker: 'Student club · Vice President · Oct 2026 – Present',
        title: 'High-Performance Computing Club',
        body: [
          'RouteEdge made one thing clear: deciding where a workload should run, and why, is becoming a core skill. GPUs, NPUs, FPGAs, ASICs and CPUs each suit a different part of the job.',
          'So we started HPC, a project-based club that builds the hardware AI runs on. Every build targets a real AI workload, hardware and software are designed together, and prototypes go on FPGAs and dev boards in weeks. No experience needed, all majors welcome. We held our first callouts in October 2026.',
        ],
        media: [{ src: 'media/hpc-flyer.webp', alt: 'HPC club flyer: Build the hardware AI runs on. Callouts Monday 10/26 in BHEE 129 and Thursday 10/29 in ARMS 1010, 6 to 7 PM', caption: 'Our callout flyer' }],
        tags: ['FPGA', 'AI accelerators', 'Hardware–software co-design'],
        points: [
          'As Vice President, I helped launch the club and now lead recruitment and project development across GPU computing, computer architecture, digital design and AI hardware.',
          'I work alongside founder and president Aiyan Alam, chief engineer Sruthika Shivakumar and Sarathi Velmurugan to shape what we build and teach.',
        ],
      }
    ],
  },
]

/* ── Hackathons: from Srivalli's posts and the certificates in her Drive folder ── */
export const hackathonIntro = 'Hackathons are where I learn fastest: a deadline, a team, and something that has to work by the end. Newest first; my high-school hackathons are under Before Purdue.'
export const hackathonStories: Story[] = [
  {
    id: 'hack-routeedge',
    kicker: 'Purdue Institute of CHIPS and AI Hackathon · Finalist · Sep 2026',
    title: 'RouteEdge',
    body: [
      'Where should an AI workload actually run? On an edge device, for less network overhead and more privacy? Or on a server, for more compute? That question became RouteEdge: an adaptive, hardware-aware edge/cloud AI runtime that decides where each job runs based on the workload, the hardware, the network, the app’s constraints and the goal being optimized.',
      'To show the idea works beyond one kind of AI workload, we built two routing pipelines:',
    ],
    points: [
      'LLM inference: deployed Qwen2.5-0.5B on a Raspberry Pi and an NVIDIA RTX 3050 laptop GPU server, profiled inference on both, and routed requests by goals like latency and energy efficiency.',
      'Computer vision: a selective-offloading pipeline where camera frames are handled by lightweight vision on the Pi, or sent over the network for heavier MediaPipe Hands inference on the GPU, based on local confidence, network conditions and system constraints.',
      'After several intense days of building, profiling, debugging and integrating, we had a working heterogeneous AI system: an embedded device, networking, GPU compute, two AI workloads, routing policies and a visualization dashboard.',
    ],
    tags: ['Edge AI', 'Hardware–software co-design', 'Raspberry Pi', 'NVIDIA GPU', 'Qwen2.5', 'MediaPipe'],
    people: 'With Aiyan Alam and Sarathi Velmurugan. Thanks to Professors Kaushik Roy and Anand Raghunathan.',
  },

  {
    id: 'hack-starkhacks',
    kicker: 'StarkHacks · Humanoid Robot Club Purdue · 36 hours · Apr 2026',
    title: 'A wrist-worn WiFi mapping device',
    body: [
      '36 hours and 20 cans of Monster later, my team shipped a wearable that maps nearby WiFi networks in real time from GPS and signal strength. An ESP32-S3 scans for access points and a 240×320 TFT screen shows them on a radar-style interface. As you walk, it plots hotspots in space, turning signal strength into a live map for network auditing and finding dead zones.',
      'I came in with zero embedded-systems experience. It was my first time building something that was both hardware and software, and a crash course in systems thinking and real-time UI.',
    ],
    points: [
      'Scanning interface: a real-time animated radar for active WiFi detection.',
      'Network list view: top networks ranked, with signal bars based on RSSI.',
      'GPS radar mode, the core feature: hotspots plotted on a rotating radar synced to the gyroscope.',
      'What I worked through: SPI display rendering, non-blocking code with millis(), a state machine for multiple screens, and button debouncing.',
    ],
    tags: ['ESP32-S3', 'NEO-6M GPS', 'TFT display (LovyanGFX)', 'WS2812B LEDs', 'Arduino'],
    links: [{ label: 'See it on Devpost', href: 'https://lnkd.in/gjq6gK4C' }],
    people: 'With Jared Oelschlager, Ashton Tran and Nyxx (Boise State University).',
  },
]
export const earlyHackathons: Story[] = [
  {
    id: 'hack-sih',
    kicker: 'Smart India Hackathon Junior · Grand Finale · Aug 2022',
    title: 'An AI-based smart garment for early detection of breast cancer',
    body: [
      'Smart India Hackathon is a nationwide program where students solve real problems. In 2022 it launched its first Junior edition, and our team presented our idea at the grand finale in the MedTech/BioTech/HealthTech category. It was an overwhelming experience.',
      'The smart garment began at the ACIC-CBIT Ideathon (below). Its design is now a UK Registered Design, No. 6332718.',
    ],
    media: [{ src: 'media/cert-sih.webp', alt: 'Smart India Hackathon 2022 participation certificate awarded to Akella Srivalli, SIH Junior Grand Finale', caption: 'SIH Junior Grand Finale, August 2022' }],
    tags: ['AI', 'Wearables', 'Healthcare'],
    people: 'Thanks to Dr. M. K. Kaushik, Dr. M. T. L. Gayatri, Saritha Rajesh Kumar and Sanjaya Sarangi.',
  },

  {
    id: 'hack-acic',
    kicker: 'ACIC-CBIT Ideathon → I2P (Idea to Prototype) cohort · Dec 2021 – May 2022',
    title: 'Smart Garment: from idea to prototype',
    body: [
      'Our idea started at Ideathon 2021 on the Sustainable Development Goals, run by the Atal Community Innovation Centre at CBIT, Hyderabad (6–8 December 2021). It was picked for the Idea to Prototype cohort, and from December 2021 to May 2022 I worked on the prototype in a prototype-development internship.',
      'At Demo Day on 28 May 2022 we presented the garment to guests from industry and government, and a local newspaper covered the exhibition.',
    ],
    media: [
      { src: 'media/acic-demo.webp', alt: 'Srivalli explaining the smart garment prototype to guests at a table with a laptop and circuit', caption: 'Demonstrating the prototype', fit: 'cover' },
      { src: 'media/acic-pitch.webp', alt: 'Srivalli and her teammate pitching on stage with microphones', caption: 'Pitching on stage', fit: 'cover' },
      { src: 'media/acic-news.webp', alt: 'Telugu newspaper clipping about the CBIT innovation exhibition, mentioning a smart garment for early breast cancer detection in women', caption: 'Newspaper coverage (Telugu)' },
      { src: 'media/acic-demoday.webp', alt: 'ACIC CBIT R&D Foundation I2P cohort Demo Day poster, 28 May 2022', caption: 'Demo Day, 28 May 2022' },
    ],
    tags: ['Prototyping', 'Wearables', 'Pitching'],
    people: 'With guidance from Dr. M. K. Kaushik, Centre Head, ACIC-CBIT.',
  },

  {
    id: 'hack-msme',
    kicker: 'Green Hackathon · ni-msme, Hyderabad · First prize · Mar 2022',
    title: 'An AI + IoT smart hybrid model for green energy',
    body: [
      'Held as part of the International Conference on Green Energy: Powering MSMEs for Future, on 24–25 March 2022. Our team won first prize in the Energy Saving Technology theme.',
      'We proposed an AI and IoT based smart hybrid model for sustainable and secure green energy, as a step toward India’s smart-grid vision.',
    ],
    points: [
      'Collect and process smart-meter data and send it to a cloud server.',
      'A scheduling algorithm for how much energy appliances use.',
      'An AI pipeline (neural networks, transfer learning, anomaly detection) to flag malfunctioning smart meters.',
      'An app so consumers can see and manage their energy use.',
    ],
    media: [{ src: 'media/cert-msme.webp', alt: 'ni-msme certificate: Akella Srivalli of DAV Public School secured first position, theme Energy Saving Technology, Green Hackathon, March 2022', caption: 'First position certificate' }],
    tags: ['IoT', 'Smart grid', 'Anomaly detection', 'Renewable energy'],
  },

  {
    id: 'hack-toycathon',
    kicker: 'Toycathon · Ministry of Education’s Innovation Cell · Winner · Jun 2021',
    title: 'Re‘new’ Game: the joy of sharing',
    body: [
      'Toycathon 2021 drew over 17,000 toy and game ideas from across India. 2,537 reached the grand finale, and 1,567 digital and paper-based ideas competed online on 22–24 June 2021. Our team, Tech Buds, was one of 117 winning teams, with a prize of ₹25,000.',
      'Our entry was a board game about energy. Players own resources like coal, gas, solar, wind and water, and earn reward points for using them well and sharing them with others.',
    ],
    points: [
      'Teaches the pros and cons of renewable and non-renewable energy through play.',
      'Players can become “prosumers” by making solar power at home and selling it back.',
      'Includes electric-vehicle charging stations, a banker-style service provider, quick quizzes and short videos.',
    ],
    media: [{ src: 'media/cert-toycathon.webp', alt: 'Toycathon 2021 winner certificate awarded to A V S M Srivalli of team Tech Buds', caption: 'Winner certificate' }],
    tags: ['Game design', 'Renewable energy', 'Education'],
  },
]

/* ── Hero index: the stories each focus links to, and the blocks for the other sections ── */
export const focusIndex: Record<'semiconductors' | 'ai-hpc', { id: string; kicker: string; title: string }[]> = {
  semiconductors: [
    { id: 'semi-101', kicker: 'Three courses · Jan – Feb 2026', title: 'Semiconductor 101: Memory, Design and Fabrication' },
    { id: 'intel-asu', kicker: 'Top 10 of 150 teams · Apr 2026', title: 'Intel × ASU Semiconductor Student Challenge' },
    { id: 'cobots', kicker: 'Research poster · Spring Undergraduate Research Conference · Apr 2026', title: 'Cobots in the Semiconductor Industry: Fundamentals and Future Aspects' },
    { id: 'crest', kicker: 'CREST Summer Research · Jun – Jul 2026', title: 'Hyperspectral imaging for semiconductor thin-film analysis' },
  ],
  'ai-hpc': [
    { id: 'socet', kicker: 'Purdue SoCET · AI Hardware Researcher · Aug 2026 – Present', title: 'Atalla: a custom AI accelerator chip' },
    { id: 'routeedge', kicker: 'Hackathon finalist · Purdue Institute of CHIPS and AI · Sep 2026', title: 'RouteEdge: where should an AI workload run?' },
    { id: 'hpc-club', kicker: 'Student club · Vice President · Oct 2026 – Present', title: 'High-Performance Computing Club' },
  ],
}
export const sectionBlocks: { id: string; title: string; items: string[]; highlight?: boolean; early?: boolean; link?: { id: string; label: string } }[] = [
  { id: 'experience', title: 'Experience', items: ['SoCET AI Hardware, Atalla', 'CREST summer research, BITS Pilani', 'Three research-conference presentations', 'SWE × Caterpillar SNR study'] },
  { id: 'hackathons', title: 'Hackathons', items: ['RouteEdge, CHIPS and AI finalist', 'StarkHacks WiFi-mapping wearable'] },
  { id: 'leadership', title: 'Leadership', items: ['Vice President, HPC Club', 'ENGR 131 teaching assistant', 'Shreve ESC peer tutor', 'WiE mentor', 'Purdue Student Government'] },
  { id: 'honors', title: 'Honors & more', items: ['Dean’s List, Fall 2025', 'UK Registered Design No. 6332718', 'Semiconductor 101 series, RCR, Claude Academy'] },
  { id: 'projects', title: 'Projects', items: ['2K7 final project', 'OhmNet: a neural network built from resistors', 'ENGR 132 Cruise Auto'] },
  { id: 'learning', title: 'Courses & learning', items: ['My ECE 20007 lab prep guide', 'My PMPP notes', 'CS:APP, Dive into Deep Learning', 'DS 221 and DS 295', 'Nand to Tetris, UVM guide'] },
  { id: 'before', title: 'Connecting the dots', early: true, items: ['High school', 'Project intern at Vishnu Foundation TBI · President, The Money Talkies · Debate Officer, Online Model UN'], link: { id: 'early-hackathons', label: 'High school hackathons' } },
]

/* ── Experience ── */
export const experienceIntro = 'Research, industry-style problem solving, and presenting the work: what I have done outside the classroom so far.'
export const experienceStories: Story[] = [
  {
    id: 'exp-socet',
    kicker: 'Purdue SoCET · AI Hardware Researcher · Aug 2026 – Present',
    title: 'Mapping the flow of the Atalla accelerator',
    body: [
      'On the AI Hardware team’s Multi-Tiling subteam in Purdue’s System-on-Chip Extension Technologies program, I am mapping the general flow of Atalla, a student-designed AI accelerator, from end to end. The subteam’s goal is to split AI models across Atalla’s cores and keep data on-chip.',
    ],
    tags: ['Computer architecture', 'AI accelerators'],
    links: [{ label: 'Read more in AI Hardware & HPC', href: '#socet' }],
  },

  {
    id: 'exp-crest',
    kicker: 'CREST, BITS Pilani · Summer Research Intern · Jun – Jul 2026 · Hyderabad',
    title: 'Hyperspectral imaging: two projects',
    body: ['Summer research at the Center for Research Excellence in Semiconductor Technologies (CREST), BITS Pilani: two projects using hyperspectral images and machine learning, one in agriculture and one in semiconductors. Report: “Hyperspectral Imaging and Machine Learning Pipeline for Non-Destructive Defect and Strain Mapping.”'],
    groups: [
      {
        name: 'Project 1: Hyperspectral imaging for pesticide detection',
        points: [
          'Built an end-to-end pipeline: reflectance calibration, ROI extraction, SNV, MSC, Savitzky–Golay filtering, derivatives and feature engineering.',
          'Implemented PCA, wavelength selection (CARS, SPA, UVE, LAR) and ML models (SVM, Random Forest, KNN, XGBoost) with group-aware cross-validation.',
          'Developed entropy-weighted ensemble models for classification with fewer bands and computationally efficient inference.',
        ],
      },
      {
        name: 'Project 2: Hyperspectral imaging for semiconductor thin-film analysis',
        points: [
          'Developed an analysis pipeline with radiometric calibration, spectral preprocessing, PCA and exploratory spectral analysis.',
          'Built an unsupervised anomaly-detection framework using PCA, clustering and spatial mapping to locate defects.',
          'Investigated AI-driven hyperspectral metrology for non-destructive thin-film characterization and large-area inspection.',
        ],
      },
    ],
    tags: ['Hyperspectral imaging', 'PCA', 'SVM', 'Random Forest', 'XGBoost', 'Anomaly detection'],
    links: [{ label: 'Watch the thin-film video', href: 'https://www.youtube.com/watch?v=Nt0wWjHSWc8' }],
  },

  {
    id: 'exp-urc',
    kicker: 'Purdue Office of Undergraduate Research · Apr – Nov 2026',
    title: 'Undergraduate Research Conference presentations',
    body: ['One presentation each term in 2026. Newest first.'],
    timeline: [
      {
        when: 'Fall 2026',
        title: 'SoCET AI Hardware: Atalla multi-tiling',
        text: 'Presenting with the SoCET AI Hardware Multi-Tiling subteam on Atalla, a student-designed AI accelerator: how AI models are split across its cores, and the end-to-end flow of the accelerator that I am mapping.',
        link: { label: 'More about Atalla', href: '#socet' },
        media: { src: 'media/poster-atalla.webp', alt: 'Atalla 0x02 AI Accelerator Multi-Tiling poster from Purdue SoCET: bootloader infrastructure, training support, Atalla architecture and future goals', caption: 'The multi-tiling team’s Atalla 0x02 poster (contributors are listed on the poster)' },
      },

      {
        when: 'Summer 2026',
        title: 'CREST summer research',
        text: 'Presented my CREST summer research on hyperspectral imaging.',
        link: { label: 'Read about the projects', href: '#exp-crest' },
      },

      {
        when: 'Spring 2026',
        title: 'Cobots in the Semiconductor Industry: Fundamentals and Future Aspects',
        text: 'My first research poster, as a first-year engineering student. Cleanroom rules keep people off the fab floor, yet the robots there still need human expertise to stay healthy. I explored mechanical wear, electrical degradation and AI-driven predictive maintenance, and argued that today’s reactive systems should give way to unified, self-healing frameworks powered by adaptive AI. Mentored by Professor Vijay Gupta.',
        link: { label: 'Read the full story', href: '#cobots' },
        media: { src: 'media/poster-cobots.webp', alt: 'Research poster: Cobots in Semiconductor Industry, Fundamentals and Future Aspects, by Srivalli Akella with Professor Vijay Gupta', caption: 'My poster, Spring 2026' },
      },
    ],
  },

  {
    id: 'exp-swe-cat',
    kicker: 'Society of Women Engineers · Technical Solutions × Caterpillar Inc. · Jan – Apr 2026',
    title: 'A signal-to-noise ratio study for accelerometers',
    body: [
      'We built a MATLAB signal-processing tool that checks the health of accelerometer data. By comparing key engine frequencies against background noise, it automatically flags compromised test trials, saving time and protecting data integrity in high-stakes engineering tests.',
    ],
    points: [
      'Method: used Fast Fourier Transforms to move from the time domain to the frequency domain, with the engine’s “once per rev” signal as the benchmark.',
      'Calculating SNR: built a custom metric from 2.5 Hz bins around harmonic benchmarks. Anything outside those windows counts as noise, giving clear “Noisy” or “Clean” flags.',
      'Finding: the velocity domain is the most reliable for machine health (ISO 10816). It concentrates signal energy and suppresses high-frequency noise.',
      'Challenges: sensor bias drift in the displacement domain, and cleaning NaN values out of real-world data.',
    ],
    media: [
      { src: 'media/swe-1.webp', alt: 'Title slide: Signal to Noise Ratio Study for Accelerometers, SWE Technical Solutions, Spring Semester 2026, by Haasini Sabbella, Amelia Mietus and Akella Srivalli', caption: 'Title' },
      { src: 'media/swe-2.webp', alt: 'Slide: objective, tool used (MATLAB) and deliverables of the SNR tool', caption: 'Objective and deliverables' },
      { src: 'media/swe-3.webp', alt: 'Slide: the method in three steps, Fast Fourier Transformation, find normal RPM, signal-to-noise ratio', caption: 'The method' },
      { src: 'media/swe-4.webp', alt: 'Slide: how SNR is found, 2.5 Hz bins around fundamental frequency benchmarks; SNR equals average energy in harmonic bins over average energy in the gaps', caption: 'How we defined SNR' },
    ],
    tags: ['MATLAB', 'FFT', 'Signal processing', 'Vibration analysis'],
    people: 'With Haasini Sabbella and Amelia Mietus. Slides from our Spring 2026 presentation (methods only).',
  },
]

/* ── Leadership: role list in the style of a résumé (newest focus first, as Srivalli ordered it) ── */
export type LeadRole = { mono: string; when: string; where?: string; role: string; org: string; points: string[]; quote?: string }
export const leadershipIntro = { quote: 'Leadership is a two-way street, loyalty up and loyalty down.', by: 'Rear Admiral Grace Hopper, computing pioneer' }
export const leadershipRoles: LeadRole[] = [
  {
    mono: 'HP', when: 'Oct 2026 – Present', where: 'West Lafayette, Indiana',
    role: 'Vice President', org: 'High-Performance Computing Club (HPC)',
    points: [
      'As Vice President, I helped launch the club and lead recruitment and project development across GPU computing, computer architecture, digital design and AI hardware, alongside founder and president Aiyan Alam.',
      'A student-led club working to advance the next generation of computing through innovation, research, education and collaboration.',
      'We bridge academia and industry with hands-on projects, technical workshops, research initiatives, industry partnerships and networking in HPC, AI, computer architecture, semiconductors and parallel computing.',
      'Our vision is a global network of university chapters: a community that pushes the boundaries of computing together.',
    ],
    quote: 'Building the future of computing, together.',
  },

  {
    mono: 'EN', when: 'Sep 2026 – Present', where: 'Purdue College of Engineering',
    role: 'Undergraduate Teaching Assistant & Peer Mentor', org: 'ENGR 13100, First-Year Engineering',
    points: [
      'Guide first-year students through foundational engineering design, MATLAB data analysis and programming.',
      'Facilitate collaborative lab sessions and teamwork discussions, including CATME team dynamics; give targeted debugging help, guide design thinking and reinforce good technical documentation.',
      'Work with faculty and instructional staff to evaluate project deliverables, give constructive feedback and keep the class inclusive and supportive.',
    ],
  },

  {
    mono: 'SE', when: 'Sep 2026 – Present', where: 'Shreve Residence Hall · Part-time',
    role: 'Shreve ESC Peer Tutor', org: 'Purdue Engineering Student Success',
    points: [
      'Evening peer-to-peer academic support for engineering students, guiding them toward collaborative, concept-driven problem-solving and documenting sessions in BoilerConnect.',
    ],
  },

  {
    mono: 'WE', when: '2025 – Present', where: 'Purdue University',
    role: 'Mentor (and former mentee)', org: 'Purdue Women in Engineering Mentors & Mentees',
    points: [
      'As a freshman in a new country, I was juggling new classes and routines and worrying about every detail. My mentors, Arshia Mehra and Meena Rajesh, gave me a sense of direction and kept checking in, which reminded me I wasn’t figuring it out alone.',
      'This year I’m on the other side, mentoring Amy and Aarushi. My goal is simple: to be for them what Arshia and Meena were for me.',
    ],
  },

  {
    mono: 'PS', when: 'Aug 2025 – Feb 2026', where: 'Purdue University',
    role: 'Engagement Director', org: 'Purdue Student Government',
    points: [
      'Engagement is the main bridge between PSG and the student body, responsible for bringing students into PSG’s work.',
      'Our committee built programs and tools to share PSG’s efforts with students and student organizations, and to carry their questions, ideas and concerns to the right branch of PSG.',
    ],
  },
]

/* ── Before Purdue (high school, 2021 – 2024): kept apart from college work ── */
export const beforeIntro = 'Before Purdue, I was a high-schooler in Hyderabad who kept saying yes: a research internship at an incubator, a financial-literacy club I ran for two and a half years, and a debate role at an online Model UN. Newest first.'
export const beforeRoles: LeadRole[] = [
  {
    mono: 'VF', when: 'Dec 2022 – Jul 2024', where: 'India · Hybrid',
    role: 'Project Intern', org: 'Vishnu Foundation TBI',
    points: [
      'Research, literature surveys and problem identification.',
      'Model development, simulation and prototyping, plus a software interface.',
      'Patent publishing.',
    ],
  },
  {
    mono: 'MT', when: 'Feb 2022 – Sep 2024', where: 'Hyderabad, Telangana',
    role: 'President', org: 'The Money Talkies, a financial literacy club',
    points: [
      'Started from one belief: a lack of financial literacy is a big problem for my generation.',
      'Taught personal finance, behavioral economics, budgeting, cash flow, saving, the time value of money, loans and consumer credit, and stocks through presentations, interactive sessions and fun activities that checked understanding.',
      'Created graphic content for the lessons, and ran the club, including outreach and creative writing.',
    ],
  },
  {
    mono: 'MU', when: 'Mar 2022 – Dec 2022', where: 'Remote',
    role: 'Debate Officer, Enrichment', org: 'Online Model United Nations',
    points: [
      'Created research guides for debates, designed care packages and collated position statements.',
      'Helped prepare and run General Assembly, Security Council, UNHRC, E4J and IAD debates.',
    ],
  },
]

/* ── End note: from Srivalli's Pinterest board “Beauty with brain!!” ── */
export const endNote = {
  quote: 'Hope and curiosity about the future seemed better than guarantees. The unknown was always so attractive to me… and still is.',
  by: 'Hedy Lamarr, actress and co-inventor of frequency-hopping spread spectrum',
  line: 'Hedy Lamarr starred in Hollywood films and co-invented frequency hopping, an idea that later wireless technologies such as WiFi and Bluetooth build on. She is all over my “Beauty with brain” moodboard, next to Ada Lovelace and Marie Curie, as a reminder that you never have to pick just one side of yourself. That’s the spirit of this site: Indian prints on the outside, chips and kernels on the inside. Thanks for reading all the way to the end.',
}

/* ── Newsletters I read (she subscribes to both) ── */
export const reading = [
  {
    name: 'SemiAnalysis', home: 'https://newsletter.semianalysis.com/',
    what: 'Deep research on semiconductors, AI infrastructure and the economics of compute.',
    pick: { title: "The Iron(wood) Throne: Google's TPU Stakes Its Claim on Inference", by: 'Bryan Shan, Alec Ibarra, Cam Quilici and others · Nov 2026', href: 'https://newsletter.semianalysis.com/p/tpu-strikes-the-king',
      why: 'SemiAnalysis argues Google’s TPUs are becoming a real inference alternative to NVIDIA, with TPUv7 matching or leading on cost-efficiency across four models in their benchmarks.' },
  },
  {
    name: 'The Deep View', home: 'https://archive.thedeepview.com/',
    what: 'A daily read on what is happening in AI, and why it matters.',
    pick: { title: "MacBook Pro's real upgrade isn't the touchscreen", by: 'Jason Hiner · Nov 2026', href: 'https://archive.thedeepview.com/p/macbook-pro-s-real-upgrade-isn-t-the-touchscreen',
      why: 'After two weeks with Apple’s new 16-inch MacBook Pro, the review argues the real gains are speed, weight and running large AI models locally, not the touchscreen.' },
  },
]

/* ── Notes I've shared: page-by-page previews (images in public/media/<base>/001.webp …) ── */
export const notes = [
  {
    id: 'ece-guide', title: 'ECE 20007 Lab Prep Guide', sub: 'My own guide · Fall 2026 · 127 pages',
    text: 'A prep guide for every lab in ECE 20007, with schematics and bonus tasks, drawn from the official lab manuals. Knowing what a lab is asking before you walk in makes all the difference.',
    base: 'media/ece', count: 127, pdf: 'media/ece20007-lab-guide.pdf',
  },
  {
    id: 'pmpp-notes', title: 'PMPP Notes', sub: 'Programming Massively Parallel Processors · Jul 2026 · 226 pages',
    text: 'My notebook for every chapter of Kirk and Hwu’s book: CUDA, GPU architecture and parallel programming. Not a replacement for the book; I hope it gets more people to read it.',
    base: 'media/pmpp', count: 226, pdf: '',
  },
]
