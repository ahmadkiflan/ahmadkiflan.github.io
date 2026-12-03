import { Button, Card } from '../components/ui.jsx'
import { ColorField, Field, ItemControls, ListField, formGrid } from './fields.jsx'
import { blankSkill } from './content.js'
import { moveItem, patchItem, removeItem } from './list.js'

export default function SkillsEditor({ skills, onChange }) {
  return (
    <div className="grid gap-6">
      {skills.map((group, i) => (
        <Card key={group._id} className="grid gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-bold">{group.group || 'Grup baru'}</h2>
            <ItemControls
              index={i}
              total={skills.length}
              onMove={(d) => onChange(moveItem(skills, i, d))}
              onDelete={() => onChange(removeItem(skills, i))}
            />
          </div>
          <div className={formGrid}>
            <Field label="Nama grup" value={group.group} onChange={(v) => onChange(patchItem(skills, i, { group: v }))} />
            <ColorField value={group.color} onChange={(v) => onChange(patchItem(skills, i, { color: v }))} />
            <ListField label="Skill" value={group.items} onChange={(v) => onChange(patchItem(skills, i, { items: v }))} />
          </div>
        </Card>
      ))}
      <div>
        <Button onClick={() => onChange([...skills, blankSkill()])}>+ Tambah grup skill</Button>
      </div>
    </div>
  )
}
