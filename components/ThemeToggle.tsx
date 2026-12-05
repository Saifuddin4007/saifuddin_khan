'use client'

import { useEffect, useState } from 'react'
import { FaMoon, FaSun } from 'react-icons/fa'

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  // On first load: read the saved theme (if any) and apply it
  useEffect(() => {
    const saved = localStorage.getItem('theme') ?? 'dark'
    setTheme(saved as 'dark' | 'light')
    document.documentElement.setAttribute('data-theme', saved)
  }, [])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    localStorage.setItem('theme', next)
    document.documentElement.setAttribute('data-theme', next)
  }

  return (
    <button
      onClick={toggle}
      className="btn btn-ghost btn-circle text-lg"
      aria-label="Toggle dark/light mode"
    >
      {theme === 'dark' ? <FaSun /> : <FaMoon />}
    </button>
  )
}