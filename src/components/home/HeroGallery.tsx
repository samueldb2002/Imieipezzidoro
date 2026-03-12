'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Project } from '@/types'
import { staggerContainer, scaleReveal } from '@/lib/animations'
import { cn } from '@/lib/utils'

interface HeroGalleryProps {
  projects: Project[]
}


export default function HeroGallery({ projects }: HeroGalleryProps) {
  const displayed = projects.slice(0, 6)

  return (
    <section className="w-full pt-16" aria-label="Featured projects gallery">
      {/* ── Desktop editorial grid ───────────────────────────────── */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="hidden md:grid gallery-grid gap-1.5"
        style={{
          gridTemplateColumns: '1.6fr 1fr 1fr',
          gridTemplateRows: '340px 280px',
        }}
      >
        {/* Item 1 — tall portrait, spans 2 rows */}
        {displayed[0] && (
          <GalleryItem
            project={displayed[0]}
            style={{ gridColumn: '1', gridRow: '1 / 3' }}
            imageSuffix="-h"
            imageWidth={960}
            imageHeight={1260}
            sizes="(max-width: 1400px) 40vw, 560px"
          />
        )}

        {/* Item 2 — top middle */}
        {displayed[1] && (
          <GalleryItem
            project={displayed[1]}
            style={{ gridColumn: '2', gridRow: '1' }}
            imageSuffix="-c"
            imageWidth={700}
            imageHeight={560}
            sizes="(max-width: 1400px) 25vw, 350px"
          />
        )}

        {/* Item 3 — top right */}
        {displayed[2] && (
          <GalleryItem
            project={displayed[2]}
            style={{ gridColumn: '3', gridRow: '1' }}
            imageSuffix="-c"
            imageWidth={700}
            imageHeight={560}
            sizes="(max-width: 1400px) 25vw, 350px"
          />
        )}

        {/* Item 4 — bottom middle */}
        {displayed[3] && (
          <GalleryItem
            project={displayed[3]}
            style={{ gridColumn: '2', gridRow: '2' }}
            imageSuffix="-c"
            imageWidth={700}
            imageHeight={420}
            sizes="(max-width: 1400px) 25vw, 350px"
          />
        )}

        {/* Item 5 — bottom right */}
        {displayed[4] && (
          <GalleryItem
            project={displayed[4]}
            style={{ gridColumn: '3', gridRow: '2' }}
            imageSuffix="-c"
            imageWidth={700}
            imageHeight={420}
            sizes="(max-width: 1400px) 25vw, 350px"
          />
        )}
      </motion.div>

      {/* ── Wide row below grid ──────────────────────────────────── */}
      {displayed[5] && (
        <motion.div
          variants={scaleReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="hidden md:block mt-1.5"
        >
          <GalleryItem
            project={displayed[5]}
            imageSuffix="-h"
            imageWidth={2400}
            imageHeight={900}
            sizes="100vw"
            wideAspect
          />
        </motion.div>
      )}

      {/* ── Mobile: vertical stack ───────────────────────────────── */}
      <div className="md:hidden space-y-1.5">
        {displayed.slice(0, 4).map((project, i) => (
          <GalleryItem
            key={project.slug}
            project={project}
            imageSuffix={i % 2 === 0 ? '-h' : '-c'}
            imageWidth={800}
            imageHeight={600}
            sizes="100vw"
          />
        ))}
      </div>
    </section>
  )
}

// ── Individual gallery item ────────────────────────────────────────────────

interface GalleryItemProps {
  project: Project
  style?: React.CSSProperties
  imageSuffix: string
  imageWidth: number
  imageHeight: number
  sizes: string
  wideAspect?: boolean
}

function GalleryItem({
  project,
  style,
  imageSuffix,
  imageWidth,
  imageHeight,
  sizes,
  wideAspect = false,
}: GalleryItemProps) {
  const src = project.coverImage.src

  return (
    <motion.div
      variants={scaleReveal}
      style={style}
      className={cn(
        'relative overflow-hidden group cursor-pointer',
        wideAspect ? 'aspect-[21/8]' : 'h-full'
      )}
    >
      <Link href={`/projects/${project.slug}`} className="block h-full">
        <Image
          src={src}
          alt={project.coverImage.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.04]"
          priority={style?.gridColumn === '1'}
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Project info on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]">
          <p className="font-inter text-label text-ivory/70 uppercase tracking-widest mb-1">
            {project.location}
          </p>
          <p className="font-cormorant text-xl italic text-ivory leading-tight">
            {project.title}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
