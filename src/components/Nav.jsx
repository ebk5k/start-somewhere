import { useEffect, useState } from 'react'

const LINKS = [
  { id: 'indonesia', label: 'Indonesia' },
  { id: 'france', label: 'France' },
  { id: 'iceland', label: 'Iceland' },
  { id: 'egypt', label: 'Egypt' },
]

export default function Nav() {
  const [active, setActive] = useState(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.6)
    }

    // IntersectionObserver for active section
    const observers = []
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id)
        },
        { threshold: 0.5 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    // Also listen on the snap container if present
    const container = document.querySelector('.snap-container')
    if (container) {
      container.addEventListener('scroll', onScroll)
    } else {
      window.addEventListener('scroll', onScroll)
    }

    return () => {
      observers.forEach((o) => o.disconnect())
      if (container) container.removeEventListener('scroll', onScroll)
      else window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between
                  px-[clamp(1.5rem,4vw,3rem)] h-16 transition-all duration-300
                  ${scrolled ? 'backdrop-blur-md bg-black/30' : 'bg-transparent'}`}
    >
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="font-sans font-medium text-[0.85rem] tracking-[0.2em] text-offwhite/90
                   hover:text-offwhite transition-colors"
      >
        Start Somewhere
      </button>

      <div className="hidden sm:flex items-center gap-6 text-[0.85rem]">
        {LINKS.map((l) => (
          <button
            key={l.id}
            onClick={() => scrollTo(l.id)}
            className={`tracking-wide transition-all duration-200
                        ${active === l.id
                          ? 'text-offwhite underline underline-offset-4'
                          : 'text-offwhite/60 hover:text-offwhite'}`}
          >
            {l.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
