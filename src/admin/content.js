/* Mengubah content.json menjadi data yang enak diedit, dan sebaliknya.
   Saat diedit, tiap skill/project diberi _id supaya React bisa melacaknya
   ketika urutan berubah. _id dibuang lagi sebelum disimpan. */

let counter = 0
export const newId = () => ++counter

export const blankSkill = () => ({ _id: newId(), group: '', color: 'pink', items: [] })

export const blankProject = () => ({
  _id: newId(),
  name: '',
  kind: 'Fullstack',
  color: 'pink',
  year: String(new Date().getFullYear()),
  desc: '',
  stack: [],
  live: '',
  repo: '',
  draft: false,
})

/** content.json -> data untuk form. */
export function toEditable(content) {
  const profile = content.profile ?? {}
  return {
    profile: { ...profile, about: profile.about ?? [], stats: profile.stats ?? [] },
    skills: (content.skills ?? []).map((g) => ({ ...blankSkill(), ...g })),
    projects: (content.projects ?? []).map((p) => ({ ...blankProject(), ...p })),
  }
}

/** Data form -> content.json bersih (tanpa _id, tanpa baris kosong). */
export function toContent({ profile, skills, projects }) {
  const dropId = ({ _id, ...rest }) => rest
  return {
    profile: {
      ...profile,
      about: profile.about.map((t) => t.trim()).filter(Boolean),
      stats: profile.stats.filter(([value, label]) => value || label),
    },
    skills: skills.map(dropId),
    projects: projects.map(dropId),
  }
}
