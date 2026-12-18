import { Button, Card, SkillChip } from './ui.jsx'
import { bgClass } from '../lib/colors.js'

export default function ProjectCard({ project }) {
  const { name, kind, year, color, desc, stack, live, repo, draft } = project

  return (
    <Card className="flex min-w-0 flex-col p-0 transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg">
      <div className={`flex items-center justify-between border-b-3 border-ink px-5 py-3.5 font-mono text-xs font-bold text-black ${bgClass[color]}`}>
        <span>{kind.toUpperCase()}</span>
        <span>{year}</span>
      </div>

      <div className="flex flex-1 flex-col gap-3.5 p-5 pt-4">
        <h3 className="text-3xl leading-tight font-bold break-words">{name}</h3>
        <p>{desc}</p>

        <div className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <SkillChip key={tech} name={tech} />
          ))}
        </div>

        {draft && <p className="font-mono text-xs opacity-75">// sample content, edit it from the admin page</p>}

        <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
          {live && (
            <Button as="a" href={live} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 text-sm">
              Visit site ↗
            </Button>
          )}
          {repo && (
            <Button as="a" href={repo} target="_blank" rel="noopener noreferrer" color="white" className="px-3 py-1.5 text-sm">
              Code ↗
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
