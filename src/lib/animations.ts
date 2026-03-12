import { Variants } from 'framer-motion'

// Easing curves
export const easings = {
  editorial: [0.25, 0.1, 0.25, 1],
  smoothOut: [0.0, 0.0, 0.2, 1],
  inExpo: [0.76, 0, 0.24, 1],
  outExpo: [0.16, 1, 0.3, 1],
} as const

// Fade up — used for most content blocks
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easings.editorial },
  },
}

// Fade in — used for images and overlay elements
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
}

// Scale reveal — used for image cards entering viewport
export const scaleReveal: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: easings.editorial },
  },
}

// Stagger container — parent for staggered children
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
}

// Slide up — used for text reveals behind clip path
export const slideUp: Variants = {
  hidden: { y: '105%' },
  visible: {
    y: '0%',
    transition: { duration: 0.9, ease: easings.inExpo },
  },
}

// Dropdown menu
export const dropdownMenu: Variants = {
  hidden: { opacity: 0, y: -6, pointerEvents: 'none' },
  visible: {
    opacity: 1,
    y: 0,
    pointerEvents: 'auto',
    transition: { duration: 0.25, ease: easings.editorial },
  },
  exit: {
    opacity: 0,
    y: -6,
    pointerEvents: 'none',
    transition: { duration: 0.18, ease: 'easeIn' },
  },
}

// Mobile menu overlay
export const mobileOverlay: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.25, ease: 'easeIn' } },
}

// Mobile menu links
export const mobileLink: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: easings.outExpo },
  },
}

// Page transition
export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easings.editorial },
  },
}
