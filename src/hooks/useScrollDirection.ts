'use client'

import { useEffect, useRef, useState } from 'react'

type ScrollDirection = 'up' | 'down'

export function useScrollDirection(threshold = 12): ScrollDirection {
  const [direction, setDirection] = useState<ScrollDirection>('up')
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      if (currentY < 60) {
        setDirection('up')
      } else if (Math.abs(currentY - lastScrollY.current) < threshold) {
        return
      } else {
        setDirection(currentY > lastScrollY.current ? 'down' : 'up')
      }
      lastScrollY.current = currentY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return direction
}
