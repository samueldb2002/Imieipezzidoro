'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Project } from '@/types'
import SectionLabel from '@/components/ui/SectionLabel'
import { fadeUp, staggerContainer } from '@/lib/animations'
import { formatCategory } from '@/lib/utils'

interface FeaturedProjectProps {
  project: Project
  flip?: boolean
}

export default function FeaturedProject({ project, flip = false }: FeaturedProjectProps) {
  const imageSrc = project.coverImage.src

  return (
    <section className="max-w-site mx-auto px-6 md:px-10 lg:px-16 py-8 md:py-12">
      <div
        className={`flex flex-col ${flip ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-16 items-center`}
      >
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          className="w-full md:w-3/5 relative overflow-hidden group aspect-[4/3]"
        >
          <Link href={`/projects/${project.slug}`} className="block h-full">
            <Image
              src={imageSrc}
              alt={project.coverImage.alt}
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.03]"
            />
          </Link>
        </motion.div>

        {/* Content */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="w-full md:w-2/5 flex flex-col justify-center"
        >
          <motion.div variants={fadeUp} className="mb-5">
            <SectionLabel>{formatCategory(project.category)}</SectionLabel>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-cormorant text-h2 md:text-[2.5rem] italic text-ink leading-[1.15] mb-4"
          >
            {project.title}
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="font-inter text-caption text-slate mb-3"
          >
            {project.location} — {project.year}
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="font-inter text-body text-charcoal leading-relaxed mb-8 max-w-sm"
          >
            {project.shortDescription}
          </motion.p>

          <motion.div variants={fadeUp}>
            <Link
              href={`/projects/${project.slug}`}
              className="group inline-flex items-center gap-3 font-inter text-caption text-charcoal hover:text-copper transition-colors duration-300"
            >
              <span>View project</span>
              <span className="block w-6 h-px bg-current transition-all duration-400 group-hover:w-10" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
