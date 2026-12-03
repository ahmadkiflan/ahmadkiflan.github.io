import { Button, Card } from '../components/ui.jsx'
import { CheckField, ColorField, Field, ItemControls, ListField, formGrid } from './fields.jsx'
import { blankProject } from './content.js'
import { moveItem, patchItem, removeItem } from './list.js'

export default function ProjectsEditor({ projects, onChange }) {
  return (
    <div className="grid gap-6">
      <p className="font-mono text-sm">Urutan di sini sama dengan urutan di situs.</p>

      {projects.map((project, i) => {
        const set = (key, value) => onChange(patchItem(projects, i, { [key]: value }))
        return (
          <Card key={project._id} className="grid gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-bold">{project.name || 'Project baru'}</h2>
              <ItemControls
                index={i}
                total={projects.length}
                onMove={(d) => onChange(moveItem(projects, i, d))}
                onDelete={() => onChange(removeItem(projects, i))}
              />
            </div>

            <div className={formGrid}>
              <Field label="Nama project" value={project.name} onChange={(v) => set('name', v)} />
              <Field label="Tahun" value={project.year} onChange={(v) => set('year', v)} />
              <Field label="Jenis (dipakai untuk filter)" placeholder="Fullstack / Frontend / Backend" value={project.kind} onChange={(v) => set('kind', v)} />
              <ColorField value={project.color} onChange={(v) => set('color', v)} />
              <Field wide multiline rows={3} label="Deskripsi" value={project.desc} onChange={(v) => set('desc', v)} />
              <ListField label="Teknologi" value={project.stack} onChange={(v) => set('stack', v)} />
              <Field label="Link situs (kosongkan jika tidak ada)" value={project.live} onChange={(v) => set('live', v)} />
              <Field label="Link kode / repo (kosongkan jika tidak ada)" value={project.repo} onChange={(v) => set('repo', v)} />
              <CheckField label="Tandai sebagai contoh (muncul catatan kecil di kartu)" checked={project.draft} onChange={(v) => set('draft', v)} />
            </div>
          </Card>
        )
      })}

      <div>
        <Button onClick={() => onChange([...projects, blankProject()])}>+ Tambah project</Button>
      </div>
    </div>
  )
}
