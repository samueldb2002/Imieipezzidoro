import type { Metadata } from 'next'
import SectionLabel from '@/components/ui/SectionLabel'
import Divider from '@/components/ui/Divider'
import ContactForm from '@/components/ui/ContactForm'
import RevealText from '@/components/ui/RevealText'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Atelier to discuss your project.',
}

export default function ContactPage() {
  return (
    <main className="pt-16 min-h-screen">
      <div className="max-w-site mx-auto px-6 md:px-10 lg:px-16 pt-24 pb-24 md:pt-32 md:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24">
          {/* Left column — info */}
          <div>
            <SectionLabel className="mb-8 inline-block">Get in touch</SectionLabel>

            <RevealText
              as="h1"
              className="font-cormorant text-h1 md:text-[3.25rem] italic text-ink leading-[1.1] mb-12"
            >
              Let&rsquo;s work<br />together
            </RevealText>

            <div className="space-y-10">
              <div>
                <p className="font-inter text-label text-slate uppercase tracking-widest mb-3">
                  Email
                </p>
                <a
                  href="mailto:studio@imieipezzidoro.com"
                  className="font-inter text-body text-charcoal hover:text-copper transition-colors duration-300"
                >
                  studio@imieipezzidoro.com
                </a>
              </div>

              <Divider className="max-w-[160px]" />

              <div>
                <p className="font-inter text-caption text-slate leading-relaxed max-w-xs">
                  We typically respond within three working days. For urgent matters,
                  please call the studio directly.
                </p>
              </div>
            </div>
          </div>

          {/* Right column — form */}
          <div className="lg:pt-24">
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  )
}
