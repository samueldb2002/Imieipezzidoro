'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Project, ProjectCategory } from '@/types'
import ProjectCard from './ProjectCard'
import SectionLabel from '@/components/ui/SectionLabel'
import Divider from '@/components/ui/Divider'
import { staggerContainer, fadeUp } from '@/lib/animations'
import { categoryMeta } from '@/data/projects'

interface ProjectGridProps {
  projects: Project[]
  category: ProjectCategory
}

export default function ProjectGrid({ projects, category }: ProjectGridProps) {
  const meta = categoryMeta[category]

  return (
    <main className="pt-16 min-h-screen">
      {/* Category header */}
      <div className="max-w-site mx-auto px-6 md:px-10 lg:px-16 pt-20 pb-16 md:pt-28 md:pb-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-3xl"
        >
          <motion.div variants={fadeUp} className="mb-6">
            <SectionLabel>{meta.label}</SectionLabel>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-cormorant text-display italic text-ink leading-[1.0] mb-6"
          >
            {meta.title}
          </motion.h1>

          <motion.p variants={fadeUp} className="font-inter text-body text-slate max-w-md">
            {meta.description}
          </motion.p>
        </motion.div>
      </div>

      <Divider className="max-w-site mx-auto px-6 md:px-10 lg:px-16" />

      {/* Projects grid */}
      <div className="max-w-site mx-auto px-6 md:px-10 lg:px-16 pt-16 pb-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-20"
        >
          {projects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={i}
              priority={i < 2}
            />
          ))}
        </motion.div>

        {projects.length === 0 && (
          <div className="py-24 text-center">
            <p className="font-inter text-body text-slate">No projects in this category yet.</p>
          </div>
        )}
      </div>

      {/* Back link */}
      <div className="max-w-site mx-auto px-6 md:px-10 lg:px-16 pb-20">
        <Divider className="mb-12" />
        <nav className="flex gap-8">
          {(['residential', 'hospitality', 'in-progress'] as ProjectCategory[]).map(
            (cat) => (
              <Link
                key={cat}
                href={`/projects/${cat}`}
                className={`font-inter text-caption transition-colors duration-200 ${
                  cat === category
                    ? 'text-charcoal underline underline-offset-4'
                    : 'text-slate hover:text-charcoal'
                }`}
              >
                {categoryMeta[cat].label}
              </Link>
            )
          )}
        </nav>
      </div>
    </main>
  )
}
