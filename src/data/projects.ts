interface Project {
  name: string
  area: string
  description: string
  role: string
  status: 'active' | 'in-development'
  repository?: string
  website?: string
}

export const projects: Project[] = [
  {
    name: 'CompileFlow',
    area: 'Execution',
    description: 'An embeddable Java process engine with versioned deployment and durable execution.',
    role: 'Creator and primary maintainer',
    status: 'active',
    repository: 'https://github.com/alibaba/compileflow',
    website: 'https://compileflow.github.io/',
  },
  {
    name: 'Longo',
    area: 'Agent infrastructure',
    description: 'Infrastructure for reliable, long-running AI agents.',
    role: 'Project in development',
    status: 'in-development',
  },
  {
    name: 'Decito',
    area: 'Decision infrastructure',
    description: 'An embeddable decision engine and strategy management platform.',
    role: 'Project in development',
    status: 'in-development',
  },
]
