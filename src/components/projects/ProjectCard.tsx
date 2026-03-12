'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Project } from '@/types'
import { scaleReveal } from '@/lib/animations'

interface ProjectCardProps {
  project: Project
  index?: number
  priority?: boolean
}

export default function ProjectCard({
  project,
  index = 0,
  priority = false,
}: ProjectCardProps) {
  const imageSrc = project.coverImage.src

  return (
    <motion.article
      variants={scaleReveal}
      custom={index}
      className="group"
    >
      <Link href={`/projects/${project.slug}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden aspect-[4/3] mb-5">
          {project.status === 'ongoing' && (
            <div className="absolute top-4 left-4 z-10">
              <span className="font-inter text-[10px] tracking-[0.14em] uppercase text-ivory bg-charcoal/80 px-2.5 py-1.5">
                In Progress
              </span>
            </div>
          )}
          <Image
            src={imageSrc}
            alt={project.coverImage.alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.04]"
          />
          {/* Subtle overlay */}
          <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/8 transition-colors duration-500" />
        </div>

        {/* Meta */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-cormorant text-h3 italic text-charcoal group-hover:text-copper transition-colors duration-300 leading-tight mb-1.5">
              {project.title}
            </h3>
            <p className="font-inter text-caption text-slate">
              {project.location}
            </p>
          </div>
          <span className="font-inter text-caption text-mist shrink-0 mt-0.5">
            {project.year}
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
