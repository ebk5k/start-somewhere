import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import DualVideo from './DualVideo'

const DESTINATIONS = [
  { id: 'indonesia', index: '01', name: 'Indonesia' },
  { id: 'france', index: '02', name: 'France' },
  { id: 'iceland', index: '03', name: 'Iceland' },
  { id: 'egypt', index: '04', name: 'Egypt' },
]

const VIDEO = 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/somewhere/landing.mp4'
const POSTER = 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/somewhere/landing.jpg'

export default function Landing() {
  const [greeting, setGreeting] = useState('— Begin anywhere. Start now.')

  useEffect(() => {
    fetch('/api/greeting')
      .then((r) => r.json())
      .then((data) => {
        if (data?.message) setGreeting('— ' + data.message)
      })
      .catch(() => {
        // keep default
      })
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="snap-section relative flex flex-col justify-between">
      <DualVideo src={VIDEO} poster={POSTER} />

      {/* Left-weighted scrim */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 60%, rgba(0,0,0,0.15) 100%)',
        }}
      />

      <div className="relative z-10 flex flex-col justify-between h-full px-[clamp(2rem,6vw,6rem)] py-[clamp(4rem,10vh,8rem)] max-w-[55%]">
        {/* Headline block */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans font-semibold text-offwhite leading-[1.02] tracking-[-0.025em]
                       text-[clamp(2.75rem,6.5vw,5.5rem)] max-w-[14ch]"
          >
            Pick a destination,
            <br />
            start your journey.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-[0.95rem] uppercase tracking-[0.15em] opacity-80 font-normal"
          >
            {greeting}
          </motion.p>
        </div>

        {/* Destination list */}
        <ul className="mt-auto space-y-0">
          {DESTINATIONS.map((d, i) => (
            <motion.li
              key={d.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.35 + i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <button
                onClick={() => scrollTo(d.id)}
                onKeyDown={(e) => e.key === 'Enter' && scrollTo(d.id)}
                className="group w-full flex items-center gap-4 py-4 border-t border-white/10
                           text-left transition-colors duration-250 hover:bg-white/5 focus:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
              >
                <span className="font-serif text-[0.9rem] opacity-60 w-8 shrink-0">
                  {d.index}
                </span>
                <span
                  className="font-sans font-medium text-[clamp(1.75rem,3.5vw,2.75rem)]
                             transition-transform duration-250 ease-out group-hover:translate-x-6"
                >
                  {d.name}
                </span>
                <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-250 text-xl">
                  →
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
