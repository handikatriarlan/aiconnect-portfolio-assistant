// Portfolio data the MCP tool searches. Kept small and factual.

export const PROJECTS = [
  {
    name: 'DiGasss (Digital Access and Asset Sumatera)',
    role: 'Software Engineer at Qansa, Jan-Dec 2026',
    stack: ['Laravel', 'Livewire', 'PHP', 'MySQL', 'Redis', 'Alpine.js'],
    summary:
      'National-scale platform for telecommunication access-network asset and operations management for Telkom Infrastruktur Indonesia. Worked on reconciliation modules and SQL optimisation across 1M+ records, cutting latency by about 40%.',
    keywords: ['telecom', 'asset', 'reconciliation', 'sql', 'backend', 'national'],
  },
  {
    name: 'SIMPRODI',
    role: 'Freelance developer',
    stack: ['Laravel', 'Livewire', 'MySQL'],
    summary:
      'Study-program information system for a university library-science programme, used in production by lecturers and students.',
    keywords: ['university', 'education', 'information system', 'freelance'],
  },
  {
    name: 'SIMRS API layer',
    role: 'Backend Developer Intern, RS Mitra Medika Premiere, Jul-Aug 2024',
    stack: ['Laravel', 'REST API', 'MySQL'],
    summary:
      'API layer for a hospital information system, working with 100K+ records and improving response times by 35-40%.',
    keywords: ['hospital', 'healthcare', 'api', 'backend'],
  },
  {
    name: 'POS, attendance and cooperative systems',
    role: 'Freelance developer',
    stack: ['Laravel', 'Node.js', 'React', 'MySQL', 'Docker', 'NGINX'],
    summary:
      'Point-of-sale, attendance and cooperative management systems built for local clients, including deployment on Linux VPS with Docker and NGINX.',
    keywords: ['pos', 'attendance', 'cooperative', 'deployment', 'devops', 'freelance'],
  },
  {
    name: 'AI chatbot (TF-IDF + logistic regression)',
    role: 'Personal / thesis-related project',
    stack: ['Python', 'Flask', 'scikit-learn'],
    summary:
      'A small intent-classification chatbot using TF-IDF features and logistic regression, served through a Flask API.',
    keywords: ['ai', 'chatbot', 'machine learning', 'python', 'nlp'],
  },
];

export const SEARCH_PROJECTS = 'search_projects';

export const PROJECT_TOOLS = [
  {
    name: SEARCH_PROJECTS,
    description:
      "Search Arlan Tri Handika's portfolio projects by keyword, stack or sector. Returns matching projects with role, stack and summary.",
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Keyword such as "Laravel", "hospital", "AI" or "deployment". Empty returns all projects.',
        },
      },
    },
  },
];

export function searchProjects({ query = '' } = {}) {
  const q = String(query).trim().toLowerCase();
  if (!q) return { projects: PROJECTS };
  const terms = q.split(/\s+/);
  const scored = PROJECTS.map((project) => {
    const haystack = [
      project.name,
      project.role,
      project.summary,
      ...project.stack,
      ...project.keywords,
    ]
      .join(' ')
      .toLowerCase();
    const score = terms.filter((term) => haystack.includes(term)).length;
    return { project, score };
  })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ project }) => project);
  return { projects: scored };
}
