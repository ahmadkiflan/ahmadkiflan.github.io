import { useEffect, useState } from 'react'

/**
 * Memuat content.json (diedit lewat halaman admin).
 * Mengembalikan { status: 'loading' | 'ready' | 'error', data, error }.
 */
export function useContent() {
  const [state, setState] = useState({ status: 'loading', data: null, error: null })

  useEffect(() => {
    fetch('./content.json', { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => setState({ status: 'ready', data, error: null }))
      .catch((err) => setState({ status: 'error', data: null, error: err.message }))
  }, [])

  return state
}
