import { useEffect, useState } from 'react'

const systemPrefersDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches

/**
 * Tema terang/gelap. Mulai dari pengaturan sistem; setelah tombol ditekan,
 * pilihan disimpan sebagai atribut data-theme di <html> (dibaca oleh index.css).
 */
export function useTheme() {
  const [dark, setDark] = useState(systemPrefersDark)
  const [chosen, setChosen] = useState(false)

  useEffect(() => {
    if (chosen) document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark, chosen])

  const toggleTheme = () => {
    setChosen(true)
    setDark((d) => !d)
  }

  return { dark, toggleTheme }
}
