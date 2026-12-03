/** Pita teks berjalan. Isinya diambil dari daftar skill. */
export default function Marquee({ skills }) {
  const words = skills.flatMap((group) => group.items).slice(0, 10)
  const row = words.map((word) => (
    <span key={word} className="px-5 py-2.5 font-mono font-bold whitespace-nowrap">
      {word.toUpperCase()} ✱
    </span>
  ))

  return (
    <div className="overflow-hidden border-y-3 border-ink bg-ink text-on-ink" aria-hidden="true">
      {/* Dua salinan isi, lalu digeser setengah lebar supaya terlihat tak berujung. */}
      <div className="flex w-max animate-slide motion-reduce:animate-none">
        {row}
        {row}
      </div>
    </div>
  )
}
