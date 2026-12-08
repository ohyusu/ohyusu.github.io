type ProjectLifecycle = 'maintained' | 'preview' | 'released' | 'in-development'

interface ProjectDetails {
  id: string
  name: string
  area: string
  description: string
  role: string
  lifecycle: ProjectLifecycle
}

type Project = ProjectDetails & (
  | {
      access: 'public'
      repository: string
      releases: string
      website?: { url: string; label: string }
      demo?: { url: string; label: string }
    }
  | {
      access: 'private'
      repository?: never
      releases?: never
      website?: never
      demo?: never
    }
)

export const projects: readonly Project[] = [
  {
    id: 'compileflow',
    name: 'CompileFlow',
    area: 'Workflow',
    description: 'An embeddable Java process engine. Execute BPMN and TBBPM workflows locally, with versioned deployment and durable execution available when needed.',
    role: 'Creator and primary maintainer',
    lifecycle: 'maintained',
    access: 'public',
    repository: 'https://github.com/alibaba/compileflow',
    releases: 'https://github.com/alibaba/compileflow/releases',
    website: { url: 'https://compileflow.github.io/', label: 'Website & docs (preview)' },
    demo: { url: 'https://compileflow.github.io/workbench/', label: 'Online Workbench (preview)' },
  },
  {
    id: 'longo',
    name: 'Longo',
    area: 'Agent',
    description: 'An embeddable AI agent framework and runtime for the JVM. Run agents with Java tools, keep multi-turn sessions, and add durable execution when required.',
    role: 'Creator and maintainer',
    lifecycle: 'preview',
    access: 'public',
    repository: 'https://github.com/ohyusu/longo',
    releases: 'https://github.com/ohyusu/longo/releases',
  },
  {
    id: 'decito',
    name: 'Decito',
    area: 'Decision',
    description: 'An embeddable Java decision engine with optional policy management. Evaluate policies in an application or deploy them independently through the management service.',
    role: 'Creator and maintainer',
    lifecycle: 'released',
    access: 'private',
  },
]
