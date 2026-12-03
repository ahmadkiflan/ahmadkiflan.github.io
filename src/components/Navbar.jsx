const links = [
  { label: 'Tentang', href: '#about', hideOnMobile: true },
  { label: 'Skill', href: '#skills', hideOnMobile: true },
  { label: 'Project', href: '#projects' },
  { label: 'Kontak', href: '#contact' },
]

export default function Navbar({ name, dark, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-20 border-b-3 border-ink bg-yellow text-black">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
        <a href="#top" className="bg-black px-2.5 py-0.5 text-lg font-bold text-white">
          {name.split(' ')[0]}.dev
        </a>

        <nav className="flex items-center gap-1.5" aria-label="Navigasi utama">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`border-2 border-transparent px-2 py-1 font-mono text-sm font-bold hover:border-black hover:bg-white ${
                link.hideOnMobile ? 'hidden sm:inline-block' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Ganti tema terang atau gelap"
            className="size-10 cursor-pointer border-3 border-black bg-white text-lg shadow-[3px_3px_0_#111]"
          >
            {dark ? '☀' : '☾'}
          </button>
        </nav>
      </div>
    </header>
  )
}
