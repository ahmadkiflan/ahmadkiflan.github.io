export default function Footer({ name }) {
  return (
    <footer className="mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-2 px-4 pt-10 pb-14 font-mono text-sm">
      <span>© {new Date().getFullYear()} {name}</span>
      <span>Dibuat dengan React &amp; Tailwind</span>
    </footer>
  )
}
