/* Elemen form yang dipakai berulang di semua editor. */

import { useEffect, useState } from 'react'
import { Button } from '../components/ui.jsx'
import { COLOR_NAMES } from '../lib/colors.js'

const inputClass = 'w-full min-w-0 border-3 border-ink bg-bg px-3 py-2 text-ink'
const labelClass = 'font-mono text-xs font-bold tracking-wide uppercase'

/** Satu kolom isian. multiline=true untuk textarea. */
export function Field({ label, value, onChange, wide, multiline, rows = 4, type = 'text', placeholder }) {
  const Control = multiline ? 'textarea' : 'input'
  return (
    <label className={`grid gap-1 ${wide ? 'sm:col-span-2' : ''}`}>
      <span className={labelClass}>{label}</span>
      <Control
        className={inputClass}
        type={multiline ? undefined : type}
        rows={multiline ? rows : undefined}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}

/** Isian daftar dipisah koma: "React, Node.js" <-> ["React", "Node.js"]. */
const parseList = (text) => text.split(',').map((t) => t.trim()).filter(Boolean)

export function ListField({ label, value, onChange }) {
  const [text, setText] = useState(value.join(', '))

  // Jika nilai berubah dari luar (mis. muat ulang), samakan teksnya.
  useEffect(() => {
    if (parseList(text).join('|') !== value.join('|')) setText(value.join(', '))
  }, [value]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <label className="grid gap-1 sm:col-span-2">
      <span className={labelClass}>{label}</span>
      <input
        className={inputClass}
        type="text"
        value={text}
        placeholder="pisahkan dengan koma"
        onChange={(e) => {
          setText(e.target.value)
          onChange(parseList(e.target.value))
        }}
      />
    </label>
  )
}

export function ColorField({ value, onChange }) {
  return (
    <label className="grid gap-1">
      <span className={labelClass}>Warna</span>
      <select className={inputClass} value={value} onChange={(e) => onChange(e.target.value)}>
        {COLOR_NAMES.map((name) => (
          <option key={name} value={name}>{name}</option>
        ))}
      </select>
    </label>
  )
}

export function CheckField({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-2 text-sm sm:col-span-2">
      <input type="checkbox" className="size-4" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  )
}

const smallButton = 'px-2.5 py-0.5 text-sm shadow-brutal-xs'

/** Tombol hapus dengan konfirmasi dua langkah (tanpa dialog browser). */
export function DeleteButton({ onConfirm }) {
  const [asking, setAsking] = useState(false)
  if (!asking) {
    return (
      <Button color="red" className={`${smallButton} text-white!`} onClick={() => setAsking(true)}>
        Hapus
      </Button>
    )
  }
  return (
    <span className="flex gap-2">
      <Button color="red" className={`${smallButton} text-white!`} onClick={onConfirm}>Yakin hapus?</Button>
      <Button color="white" className={smallButton} onClick={() => setAsking(false)}>Batal</Button>
    </span>
  )
}

/** Tombol naik/turun/hapus untuk satu item dalam daftar. */
export function ItemControls({ index, total, onMove, onDelete }) {
  return (
    <span className="flex flex-wrap items-center gap-2">
      <Button color="white" className={smallButton} disabled={index === 0} aria-label="Naik" onClick={() => onMove(-1)}>↑</Button>
      <Button color="white" className={smallButton} disabled={index === total - 1} aria-label="Turun" onClick={() => onMove(1)}>↓</Button>
      <DeleteButton onConfirm={onDelete} />
    </span>
  )
}

export const formGrid = 'grid gap-4 sm:grid-cols-2'
