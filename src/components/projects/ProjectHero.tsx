'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Project } from '@/types'

interface ProjectHeroProps {
  project: Project
}

export default function ProjectHero({ project }: ProjectHeroProps) {
  const heroSrc = project.heroImage.src

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative w-full overflow-hidden"
      style={{ height: 'calc(100svh - 64px)', marginTop: '64px' }}
    >
      <Image
        src={heroSrc}
        alt={project.heroImage.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Subtle bottom gradient for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent" />
    </motion.section>
  )
}
