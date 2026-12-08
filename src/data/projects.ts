interface Project {
  name: string
  area: string
  description: string
  role: string
  status: 'active' | 'preview' | 'released' | 'in-development'
  release?: { label: string; url: string }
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
    description: 'An embeddable AI agent framework and runtime for the JVM, with local sessions and optional durable execution.',
    role: 'Creator and maintainer',
    status: 'preview',
    repository: 'https://github.com/ohyusu/longo',
    release: {
      label: 'v0.1.0-alpha.1',
      url: 'https://github.com/ohyusu/longo/releases/tag/v0.1.0-alpha.1',
    },
  },
  {
    name: 'Decito',
    area: 'Decision infrastructure',
    description: 'An embeddable Java decision engine with optional policy management.',
    role: 'Creator and maintainer',
    status: 'released',
  },
]
