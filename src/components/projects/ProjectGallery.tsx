'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Project, ProjectImage } from '@/types'
import { fadeIn, staggerContainer } from '@/lib/animations'
import Divider from '@/components/ui/Divider'

interface ProjectGalleryProps {
  project: Project
}

export default function ProjectGallery({ project }: ProjectGalleryProps) {
  const images = project.images

  if (images.length === 0) return null

  // Group images into rows for editorial layout
  // Pattern: full, [pair], single, full, ...
  const rows: ProjectImage[][] = []
  let i = 0
  while (i < images.length) {
    const img = images[i]
    if (img.orientation === 'landscape' && i + 1 < images.length && images[i + 1].orientation === 'landscape') {
      // Try to pair two landscapes
      rows.push([images[i], images[i + 1]])
      i += 2
    } else if (img.orientation === 'portrait' && i + 1 < images.length && images[i + 1].orientation === 'portrait') {
      rows.push([images[i], images[i + 1]])
      i += 2
    } else {
      rows.push([images[i]])
      i += 1
    }
  }

  return (
    <section className="max-w-site mx-auto px-6 md:px-10 lg:px-16 pb-24">
      <Divider className="mb-16" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="space-y-3"
      >
        {rows.map((row, rowIndex) => {
          if (row.length === 2) {
            const isPortraitPair =
              row[0].orientation === 'portrait' && row[1].orientation === 'portrait'
            return (
              <motion.div
                key={rowIndex}
                variants={fadeIn}
                className={`grid gap-3 ${isPortraitPair ? 'grid-cols-2' : 'grid-cols-2'}`}
              >
                {row.map((img, imgIndex) => (
                  <GalleryImage key={imgIndex} image={img} delay={imgIndex * 0.1} />
                ))}
              </motion.div>
            )
          }

          // Single image — full width
          const img = row[0]
          return (
            <motion.div key={rowIndex} variants={fadeIn}>
              <GalleryImage image={img} fullWidth />
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}

// ── Gallery image component ────────────────────────────────────────────────

interface GalleryImageProps {
  image: ProjectImage
  fullWidth?: boolean
  delay?: number
}

function GalleryImage({ image, fullWidth = false, delay = 0 }: GalleryImageProps) {
  const isPortrait = image.orientation === 'portrait'
  const aspectClass = isPortrait ? 'aspect-[3/4]' : fullWidth ? 'aspect-[16/7]' : 'aspect-[4/3]'

  const src = image.src

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={`relative overflow-hidden ${aspectClass}`}
    >
      <Image
        src={src}
        alt={image.alt}
        fill
        sizes={fullWidth ? '100vw' : '(max-width: 768px) 100vw, 50vw'}
        className="object-cover"
      />
      {image.caption && (
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-ink/30 to-transparent">
          <p className="font-inter text-caption text-ivory/80">{image.caption}</p>
        </div>
      )}
    </motion.div>
  )
}
