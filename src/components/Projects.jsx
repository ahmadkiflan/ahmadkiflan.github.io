import { useState } from 'react'
import { Section } from './ui.jsx'
import ProjectCard from './ProjectCard.jsx'

export default function Projects({ projects }) {
  const [filter, setFilter] = useState('All')

  // Daftar filter dibuat dari kolom "kind" setiap project, tanpa duplikat.
  const kinds = ['All', ...new Set(projects.map((p) => p.kind))]
  const visible = filter === 'All' ? projects : projects.filter((p) => p.kind === filter)

  return (
    <Section id="projects" title="Projects" note={`// ${projects.length} projects`}>
      <div className="mb-6 flex flex-wrap gap-2.5" role="group" aria-label="Filter projects">
        {kinds.map((kind) => (
          <button
            key={kind}
            type="button"
            aria-pressed={filter === kind}
            onClick={() => setFilter(kind)}
            className="cursor-pointer border-3 border-ink bg-surface px-3.5 py-1.5 font-mono text-sm font-bold shadow-brutal-sm aria-pressed:translate-x-1 aria-pressed:translate-y-1 aria-pressed:bg-ink aria-pressed:text-on-ink aria-pressed:shadow-none"
          >
            {kind}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,20rem),1fr))] gap-7">
        {visible.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </Section>
  )
}
