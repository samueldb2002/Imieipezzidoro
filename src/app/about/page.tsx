import type { Metadata } from 'next'
import Image from 'next/image'
import SectionLabel from '@/components/ui/SectionLabel'
import Divider from '@/components/ui/Divider'
import RevealText from '@/components/ui/RevealText'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Atelier is an interior design and architecture studio founded on the belief that good spaces take time.',
}

const values = [
  {
    title: 'Slowness',
    body: 'We believe that the best design cannot be rushed. We work with a limited number of clients each year, giving each project the time and attention it requires. This is not a commercial constraint — it is a design conviction.',
  },
  {
    title: 'Material intelligence',
    body: 'We specify materials not for their cost or rarity but for how they behave in light, how they feel underhand, and how they will look in twenty years. A well-chosen material is the most durable form of beauty.',
  },
  {
    title: 'Collaboration',
    body: 'We do not work for clients — we work with them. The best projects emerge from a genuine exchange between our design knowledge and our clients\' understanding of their own lives. We listen first, draw second.',
  },
]


export default function AboutPage() {
  return (
    <main className="pt-16">
      {/* Hero image */}
      <section
        className="relative w-full overflow-hidden"
        style={{ height: 'calc(85svh - 64px)', marginTop: '64px' }}
      >
        <Image
          src="/images/renessence/01.jpg"
          alt="Renessence — curved terracotta sofa beneath arched concrete columns"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink/10" />
      </section>

      {/* Studio story */}
      <section className="max-w-site mx-auto px-6 md:px-10 lg:px-16 pt-24 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16 lg:gap-24 items-start">
          <div>
            <SectionLabel className="mb-8 inline-block">Studio</SectionLabel>

            <RevealText
              as="h1"
              className="font-cormorant text-h1 md:text-[3.25rem] italic text-ink leading-[1.1] mb-10"
            >
              Design rooted in the specific
            </RevealText>

            <div className="font-inter text-body text-charcoal leading-[1.9] space-y-6 max-w-prose">
              <p>
                I miei pezzi d&apos;oro was founded in Amsterdam in 2014 with the belief that interior design,
                at its best, is indistinguishable from architecture. We work at the point
                where the two disciplines meet — where the volume of a room and the grain
                of its floor are understood as parts of the same thought.
              </p>
              <p>
                We are a small practice by deliberate choice. Our team of eight designers
                and architects works across The Netherlands, the United Kingdom and France
                on a carefully curated selection of residential and commercial projects.
              </p>
              <p>
                Our clients come to us when they want a home or a space that feels
                unmistakably itself — rooted in its place, built to last, and designed
                around the specific texture of a life rather than a general idea of
                comfort.
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/house-on-the-dyke/01.jpg"
              alt="House on the Dyke — staircase detail"
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <Divider className="max-w-site mx-auto px-6 md:px-10 lg:px-16" />

      {/* Values */}
      <section className="max-w-site mx-auto px-6 md:px-10 lg:px-16 py-20">
        <SectionLabel className="mb-12 inline-block">How we work</SectionLabel>

        <div className="space-y-0">
          {values.map((value, i) => (
            <div key={value.title}>
              <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 md:gap-16 py-10">
                <h3 className="font-cormorant text-h3 italic text-ink">{value.title}</h3>
                <p className="font-inter text-body text-charcoal leading-[1.9] max-w-prose">
                  {value.body}
                </p>
              </div>
              {i < values.length - 1 && <Divider />}
            </div>
          ))}
        </div>
      </section>

    </main>
  )
}
