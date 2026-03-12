'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { slideUp } from '@/lib/animations'

interface RevealTextProps {
  children: React.ReactNode
  className?: string
  delay?: number
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
}

export default function RevealText({
  children,
  className,
  delay = 0,
  as: Tag = 'h1',
}: RevealTextProps) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={{
          hidden: {},
          visible: { transition: { delay } },
        }}
      >
        <motion.div variants={slideUp}>
          <Tag className={cn(className)}>{children}</Tag>
        </motion.div>
      </motion.div>
    </div>
  )
}
