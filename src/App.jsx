import { useContent } from './hooks/useContent.js'
import { useTheme } from './hooks/useTheme.js'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const { status, data, error } = useContent()
  const { dark, toggleTheme } = useTheme()

  if (status === 'loading') {
    return <p className="p-8 font-mono">Memuat…</p>
  }
  if (status === 'error') {
    return (
      <p className="p-8 font-mono">
        Gagal memuat content.json ({error}). Pastikan file itu ada di folder public.
      </p>
    )
  }

  const { profile, skills, projects } = data

  return (
    <>
      <Navbar name={profile.name} dark={dark} onToggleTheme={toggleTheme} />
      <main>
        <Hero profile={profile} />
        <Marquee skills={skills} />
        <About profile={profile} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Contact profile={profile} />
      </main>
      <Footer name={profile.name} />
    </>
  )
}
