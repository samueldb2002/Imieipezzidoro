'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollDirection } from '@/hooks/useScrollDirection'
import { dropdownMenu, mobileOverlay, staggerContainer, mobileLink } from '@/lib/animations'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

const PROJECT_LINKS = [
  { label: 'Residential', href: '/projects/residential', count: '4' },
  { label: 'Commercial', href: '/projects/hospitality', count: '4' },
  { label: 'In Progress', href: '/projects/in-progress', count: '4' },
]

export default function Header() {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const scrollDirection = useScrollDirection()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setDropdownOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const isProjectsActive = pathname.startsWith('/projects')

  return (
    <>
      <motion.header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-400',
          scrolled
            ? 'bg-ivory/92 backdrop-blur-md border-b border-mist/60'
            : 'bg-transparent'
        )}
        animate={{
          y: scrollDirection === 'down' && scrolled ? -4 : 0,
        }}
        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="max-w-site mx-auto px-6 md:px-10 lg:px-16 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-cormorant italic text-[0.95rem] tracking-wide uppercase text-ink hover:text-copper transition-colors duration-300"
          >
            I miei pezzi d&apos;oro
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {/* Projects dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                if (closeTimeout.current) clearTimeout(closeTimeout.current)
                setDropdownOpen(true)
              }}
              onMouseLeave={() => {
                closeTimeout.current = setTimeout(() => setDropdownOpen(false), 150)
              }}
            >
              <button
                className={cn(
                  'font-inter text-caption tracking-wide transition-colors duration-300 flex items-center gap-1.5',
                  isProjectsActive ? 'text-charcoal' : 'text-slate hover:text-charcoal'
                )}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
              >
                Projects
                <svg
                  width="8"
                  height="5"
                  viewBox="0 0 8 5"
                  fill="none"
                  className={cn(
                    'transition-transform duration-300',
                    dropdownOpen ? 'rotate-180' : 'rotate-0'
                  )}
                >
                  <path d="M1 1l3 3 3-3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                </svg>
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    variants={dropdownMenu}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="absolute top-full right-0 mt-3 w-52 bg-ivory border border-mist shadow-sm py-2"
                  >
                    {PROJECT_LINKS.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={cn(
                          'flex items-center justify-between px-5 py-2.5',
                          'font-inter text-caption text-charcoal hover:text-copper',
                          'transition-colors duration-200 group'
                        )}
                      >
                        <span>{link.label}</span>
                        <span className="text-mist font-inter text-[10px] tracking-wider group-hover:text-stone transition-colors">
                          {link.count}
                        </span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Standard nav links */}
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'font-inter text-caption tracking-wide transition-colors duration-300',
                  pathname === link.href
                    ? 'text-charcoal'
                    : 'text-slate hover:text-charcoal'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden flex flex-col gap-1.5 p-1"
            aria-label="Open menu"
          >
            <span className="block w-5 h-px bg-charcoal" />
            <span className="block w-4 h-px bg-charcoal" />
            <span className="block w-5 h-px bg-charcoal" />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            variants={mobileOverlay}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 bg-ivory flex flex-col"
          >
            {/* Header row */}
            <div className="flex items-center justify-between px-6 h-16 border-b border-mist/60">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="font-cormorant italic text-[0.95rem] tracking-wide uppercase text-ink"
              >
                I miei pezzi d&apos;oro
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="font-inter text-slate hover:text-charcoal transition-colors"
                aria-label="Close menu"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Links */}
            <motion.nav
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-col px-6 pt-12 pb-16 flex-1 justify-between"
            >
              <div className="space-y-1">
                <motion.p
                  variants={mobileLink}
                  className="font-inter text-label text-slate uppercase tracking-widest mb-6"
                >
                  Projects
                </motion.p>
                {PROJECT_LINKS.map((link) => (
                  <motion.div key={link.href} variants={mobileLink}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block font-cormorant text-4xl italic text-charcoal hover:text-copper transition-colors duration-200 py-1"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

                <div className="pt-8 space-y-1">
                  {NAV_LINKS.map((link) => (
                    <motion.div key={link.href} variants={mobileLink}>
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="block font-cormorant text-2xl text-slate hover:text-charcoal transition-colors duration-200 py-1"
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.p
                variants={mobileLink}
                className="font-inter text-caption text-mist"
              >
                © {new Date().getFullYear()} I miei pezzi d&apos;oro
              </motion.p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
