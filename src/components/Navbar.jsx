import {useEffect, useState} from 'react';

const links = [
  {label: 'About', href: '#about'},
  {label: 'Skills', href: '#skills'},
  {label: 'Projects', href: '#projects'},
  {label: 'GitHub', href: '#github'},
  {label: 'Contact', href: '#contact'},
];

const iconButton =
  'size-10 cursor-pointer border-3 border-black bg-white text-lg shadow-[3px_3px_0_#111] ' +
  'active:translate-x-0.5 active:translate-y-0.5 active:shadow-none';

export default function Navbar({name, dark, onToggleTheme}) {
  const [open, setOpen] = useState(false);

  // Menu mobile bisa ditutup dengan tombol Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className='sticky top-0 z-20 border-b-3 border-ink bg-yellow text-black'>
      <div className='mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5'>
        <a
          href='#top'
          onClick={() => setOpen(false)}
          className='min-w-0 truncate bg-black px-2.5 py-0.5 text-base font-bold text-white sm:text-lg'
        >
          {name.replace(/\s+/g, '').toLowerCase()}
        </a>

        {/* Layar lebar: tautan dan tombol tema langsung terlihat. */}
        <nav className='hidden items-center gap-1.5 sm:flex' aria-label='Main navigation'>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className='border-2 border-transparent px-2 py-1 font-mono text-sm font-bold hover:border-black hover:bg-white'
            >
              {link.label}
            </a>
          ))}
          <button
            type='button'
            onClick={onToggleTheme}
            aria-label='Toggle light or dark theme'
            className={iconButton}
          >
            {dark ? '☀' : '☾'}
          </button>
        </nav>

        {/* Layar sempit: satu tombol hamburger. */}
        <button
          type='button'
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls='mobile-menu'
          className={`${iconButton} sm:hidden`}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <nav
          id='mobile-menu'
          aria-label='Main navigation'
          className='border-t-3 border-black bg-yellow sm:hidden'
        >
          <ul className='mx-auto max-w-6xl px-4 py-2'>
            {links.map((link) => (
              <li key={link.href} className='border-b-2 border-black'>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className='block py-3 font-mono text-lg font-bold active:bg-white'
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className='py-3'>
              <button
                type='button'
                onClick={onToggleTheme}
                className='flex w-full cursor-pointer items-center justify-between border-3 border-black bg-white px-3 py-2 font-mono text-lg font-bold shadow-[3px_3px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none'
              >
                <span>{dark ? 'Light theme' : 'Dark theme'}</span>
                <span aria-hidden='true'>{dark ? '☀' : '☾'}</span>
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
