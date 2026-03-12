'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface AnimatedImageProps {
  src: string
  alt: string
  width: number
  height: number
  fill?: boolean
  priority?: boolean
  className?: string
  containerClassName?: string
  sizes?: string
  delay?: number
  hoverScale?: boolean
  objectPosition?: string
}

export default function AnimatedImage({
  src,
  alt,
  width,
  height,
  fill = false,
  priority = false,
  className,
  containerClassName,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  delay = 0,
  hoverScale = false,
  objectPosition = 'center',
}: AnimatedImageProps) {
  return (
    <motion.div
      className={cn('overflow-hidden', containerClassName)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      <div className={cn('relative overflow-hidden', fill ? 'h-full w-full' : undefined)}>
        <Image
          src={src}
          alt={alt}
          width={fill ? undefined : width}
          height={fill ? undefined : height}
          fill={fill}
          priority={priority}
          sizes={sizes}
          className={cn(
            'object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)]',
            hoverScale && 'group-hover:scale-[1.04]',
            className
          )}
          style={{ objectPosition }}
        />
      </div>
    </motion.div>
  )
}
