import { motion } from 'framer-motion'
import DualVideo from './DualVideo'

export default function DestinationSection({
  id,
  index,
  name,
  tagline,
  description,
  capital,
  season,
  signature,
  videoSrc,
  poster,
}) {
  return (
    <section id={id} className="snap-section relative flex items-center justify-center">
      <DualVideo src={videoSrc} poster={poster} />

      {/* Bottom-weighted scrim */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.6) 100%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto px-6">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-[0.8rem] uppercase tracking-[0.25em] opacity-70 font-normal mb-3"
        >
          {index} / 04
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-sans font-semibold leading-none tracking-[-0.02em]
                     text-[clamp(4rem,9vw,7rem)]"
        >
          {name}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-4 font-serif italic text-[clamp(1.05rem,1.4vw,1.25rem)] opacity-95 max-w-xl"
        >
          {tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-5 font-sans text-[clamp(0.95rem,1.05vw,1.05rem)] leading-[1.7] opacity-85 max-w-[560px]"
        >
          “{description}”
        </motion.p>
      </div>

      {/* Meta strip */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.75 }}
        className="absolute bottom-[clamp(2rem,5vh,4rem)] left-0 right-0 z-10
                   flex justify-center items-center gap-6 text-[0.8rem]"
      >
        <div className="flex flex-col items-center sm:flex-row sm:gap-2">
          <span className="uppercase tracking-widest opacity-50">Capital</span>
          <span className="opacity-100">{capital}</span>
        </div>
        <span className="hidden sm:block w-px h-4 bg-white/30" />
        <div className="flex flex-col items-center sm:flex-row sm:gap-2">
          <span className="uppercase tracking-widest opacity-50">Season</span>
          <span className="opacity-100">{season}</span>
        </div>
        <span className="hidden sm:block w-px h-4 bg-white/30" />
        <div className="flex flex-col items-center sm:flex-row sm:gap-2">
          <span className="uppercase tracking-widest opacity-50">Signature</span>
          <span className="opacity-100">{signature}</span>
        </div>
      </motion.div>
    </section>
  )
}
