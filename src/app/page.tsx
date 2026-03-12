import type { Metadata } from 'next'
import { getFeaturedProjects } from '@/data/projects'
import HeroGallery from '@/components/home/HeroGallery'
import HomepageIntro from '@/components/home/HomepageIntro'
import FeaturedProject from '@/components/home/FeaturedProject'
import Divider from '@/components/ui/Divider'

export const metadata: Metadata = {
  title: 'I miei pezzi d\'oro — Interior Design & Architecture',
}

export default function HomePage() {
  const featured = getFeaturedProjects()

  return (
    <>
      <HeroGallery projects={featured} />

      <HomepageIntro />

      {featured.length > 0 && (
        <>
          <Divider className="max-w-site mx-auto px-6 md:px-10 lg:px-16" />
          <div className="py-8 space-y-4">
            {featured.slice(0, 2).map((project, i) => (
              <FeaturedProject key={project.slug} project={project} flip={i % 2 !== 0} />
            ))}
          </div>
        </>
      )}
    </>
  )
}
