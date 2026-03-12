import Link from 'next/link'
import Divider from '@/components/ui/Divider'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ivory pt-16 pb-10">
      <div className="max-w-site mx-auto px-6 md:px-10 lg:px-16">
        <Divider className="mb-12" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Studio */}
          <div className="col-span-2 md:col-span-1">
            <p className="font-cormorant italic text-[0.95rem] tracking-wide uppercase text-ink mb-4">
              I miei pezzi d&apos;oro
            </p>
            <p className="font-inter text-caption text-slate leading-relaxed">
              Interior design and architecture studio.<br />
              Amsterdam · London · Paris.
            </p>
          </div>

          {/* Projects */}
          <div>
            <p className="font-inter text-label text-slate uppercase tracking-widest mb-4">
              Projects
            </p>
            <nav className="space-y-2.5">
              {[
                { label: 'Residential', href: '/projects/residential' },
                { label: 'Hospitality', href: '/projects/hospitality' },
                { label: 'In Progress', href: '/projects/in-progress' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block font-inter text-caption text-slate hover:text-charcoal transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Studio */}
          <div>
            <p className="font-inter text-label text-slate uppercase tracking-widest mb-4">
              Studio
            </p>
            <nav className="space-y-2.5">
              {[
                { label: 'About', href: '/about' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block font-inter text-caption text-slate hover:text-charcoal transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="font-inter text-label text-slate uppercase tracking-widest mb-4">
              Contact
            </p>
            <div className="space-y-2.5">
              <a
                href="mailto:studio@imieipezzidoro.com"
                className="block font-inter text-caption text-slate hover:text-charcoal transition-colors duration-200"
              >
                studio@imieipezzidoro.com
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="font-inter text-caption text-mist">
            © {year} I miei pezzi d&apos;oro. All rights reserved.
          </p>
          <p className="font-inter text-caption text-mist">
            Interior Design & Architecture
          </p>
        </div>
      </div>
    </footer>
  )
}
