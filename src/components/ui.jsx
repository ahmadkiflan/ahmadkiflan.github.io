/* Komponen dasar neo-brutalism: Button, Card, Chip, Section.
   Gaya khasnya: border tebal 3px, bayangan keras tanpa blur, warna flat. */

import { bgClass } from '../lib/colors.js'
import { SkillIcon } from '../lib/skillIcons.jsx'

const buttonBase =
  'inline-block cursor-pointer border-3 border-ink px-4 py-2 text-center font-bold text-black ' +
  'shadow-brutal-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-brutal-xs ' +
  'active:translate-x-1 active:translate-y-1 active:shadow-none ' +
  'disabled:cursor-not-allowed disabled:opacity-50'

/** Tombol atau link bergaya brutal. Pakai as="a" untuk link. */
export function Button({ as: Tag = 'button', color = 'lime', className = '', ...props }) {
  const type = Tag === 'button' ? { type: 'button' } : {}
  return <Tag className={`${buttonBase} ${bgClass[color]} ${className}`} {...type} {...props} />
}

export function Card({ className = '', ...props }) {
  return <div className={`border-3 border-ink bg-surface p-5 shadow-brutal ${className}`} {...props} />
}

export function Chip({ children }) {
  return (
    <span className="border-2 border-ink bg-bg px-2.5 py-0.5 font-mono text-sm font-bold">
      {children}
    </span>
  )
}

/** Chip dengan ikon teknologi di sisi kiri. */
export function SkillChip({ name }) {
  return (
    <span className="inline-flex items-center gap-2 border-2 border-ink bg-bg py-0.5 pr-2.5 pl-0.5 font-mono text-sm font-bold">
      <SkillIcon name={name} />
      {name}
    </span>
  )
}

/** Satu bagian halaman dengan judul kuning bergaya stiker. */
export function Section({ id, title, note, children }) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-4 pt-16">
      <div className="mb-7 flex flex-wrap items-baseline gap-3">
        <h2 className="border-3 border-ink bg-yellow px-3.5 py-1 text-[clamp(2rem,5vw,3.2rem)] leading-none font-bold text-black shadow-brutal-sm">
          {title}
        </h2>
        <span className="font-mono text-sm">{note}</span>
      </div>
      {children}
    </section>
  )
}
