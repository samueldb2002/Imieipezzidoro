'use client'

import { motion } from 'framer-motion'
import { Project } from '@/types'
import SectionLabel from '@/components/ui/SectionLabel'
import Divider from '@/components/ui/Divider'
import { staggerContainer, fadeUp } from '@/lib/animations'
import { formatCategory } from '@/lib/utils'

interface ProjectInfoProps {
  project: Project
}

const MetaItem = ({ label, value }: { label: string; value: string }) => (
  <div className="py-4 border-b border-mist last:border-none">
    <p className="font-inter text-label text-slate uppercase tracking-widest mb-1.5">
      {label}
    </p>
    <p className="font-inter text-body text-charcoal">{value}</p>
  </div>
)

export default function ProjectInfo({ project }: ProjectInfoProps) {
  return (
    <section className="max-w-site mx-auto px-6 md:px-10 lg:px-16 py-20 md:py-28">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-16 lg:gap-24"
      >
        {/* Description */}
        <div>
          <motion.div variants={fadeUp} className="mb-6">
            <SectionLabel>{project.subtitle || formatCategory(project.category)}</SectionLabel>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-cormorant text-h1 md:text-[3.5rem] italic text-ink leading-[1.1] mb-6"
          >
            {project.title}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="font-inter text-caption text-slate mb-10"
          >
            {project.location} — {project.year}
          </motion.p>

          <Divider className="mb-10" />

          <motion.p
            variants={fadeUp}
            className="font-inter text-body text-charcoal leading-[1.9] max-w-prose"
          >
            {project.description}
          </motion.p>

          {project.tags.length > 0 && (
            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-inter text-label text-slate border border-mist px-3 py-1.5 uppercase tracking-wider"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          )}
        </div>

        {/* Metadata sidebar */}
        <motion.aside variants={fadeUp} className="pt-2">
          <p className="font-inter text-label text-slate uppercase tracking-widest mb-1 pb-4 border-b border-mist">
            Project Details
          </p>
          <MetaItem label="Location" value={project.location} />
          <MetaItem label="Year" value={String(project.year)} />
          {project.area && <MetaItem label="Area" value={project.area} />}
          <MetaItem
            label="Status"
            value={project.status === 'completed' ? 'Completed' : 'In Progress'}
          />
          <MetaItem label="Category" value={formatCategory(project.category)} />
        </motion.aside>
      </motion.div>
    </section>
  )
}
