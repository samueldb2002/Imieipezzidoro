'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import { fadeUp, staggerContainer } from '@/lib/animations'

export default function HomepageIntro() {
  return (
    <section className="py-28 md:py-40 px-6 md:px-10 lg:px-16 max-w-site mx-auto">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="max-w-xl mx-auto text-center"
      >
        <motion.div variants={fadeUp}>
          <SectionLabel accent className="mb-8 inline-block">
            Studio
          </SectionLabel>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="font-cormorant text-h2 md:text-[2.75rem] italic text-ink leading-[1.2] mb-8"
        >
          Spaces made quiet enough to think in
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="font-inter text-body text-slate leading-relaxed mb-10"
        >
          We design interiors and architecture for clients who understand that
          restraint is a discipline, not an absence. Each project begins with
          listening — to the building, the landscape, and the people who will live
          within it.
        </motion.p>

        <motion.div variants={fadeUp}>
          <Link
            href="/about"
            className="group inline-flex items-center gap-3 font-inter text-caption text-charcoal hover:text-copper transition-colors duration-300"
          >
            <span>About the studio</span>
            <span className="block w-6 h-px bg-current transition-all duration-400 group-hover:w-10" />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}
