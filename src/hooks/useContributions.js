import { useEffect, useState } from 'react'

/* GitHub tidak menyediakan data grafik kontribusi tanpa token rahasia,
   jadi data diambil dari API publik github-contributions-api.jogruber.de
   (membaca grafik di profil publik). Bentuk datanya:
   { contributions: [{ date: '2026-12-19', count: 3, level: 2 }, ...] } */
const API = 'https://github-contributions-api.jogruber.de/v4'

/** Mengambil nama pengguna dari URL profil, mis. https://github.com/ahmadkiflan -> ahmadkiflan. */
export function usernameFromUrl(url = '') {
  const match = url.match(/github\.com\/([A-Za-z0-9-]+)/i)
  return match ? match[1] : ''
}

/** Mengembalikan { status: 'loading' | 'ready' | 'error', days } untuk satu tahun terakhir. */
export function useContributions(username) {
  const [state, setState] = useState({ status: 'loading', days: [] })

  useEffect(() => {
    if (!username) return
    const controller = new AbortController()
    fetch(`${API}/${username}?y=last`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((json) => {
        const days = [...json.contributions].sort((a, b) => a.date.localeCompare(b.date))
        if (days.length === 0) throw new Error('empty')
        setState({ status: 'ready', days })
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ status: 'error', days: [] })
      })
    return () => controller.abort()
  }, [username])

  return state
}
