import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getProjectBySlug, getAdjacentProjects, projects } from '@/data/projects'
import ProjectHero from '@/components/projects/ProjectHero'
import ProjectInfo from '@/components/projects/ProjectInfo'
import ProjectGallery from '@/components/projects/ProjectGallery'
import Divider from '@/components/ui/Divider'

interface PageProps {
  params: { slug: string }
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = getProjectBySlug(params.slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.shortDescription,
  }
}

export default function ProjectDetailPage({ params }: PageProps) {
  const project = getProjectBySlug(params.slug)
  if (!project) notFound()

  const { prev, next } = getAdjacentProjects(params.slug)

  const nextHeroSrc = next ? next.heroImage.src : null

  return (
    <main>
      <ProjectHero project={project} />
      <ProjectInfo project={project} />
      <ProjectGallery project={project} />

      {/* Next project */}
      {next && (
        <section className="relative overflow-hidden">
          <Divider className="max-w-site mx-auto px-6 md:px-10 lg:px-16" />
          <Link
            href={`/projects/${next.slug}`}
            className="group relative block overflow-hidden"
          >
            {/* Background image */}
            <div className="relative h-64 md:h-80 overflow-hidden">
              {nextHeroSrc && (
                <Image
                  src={nextHeroSrc}
                  alt={next.title}
                  fill
                  sizes="100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03] filter brightness-50"
                />
              )}
            </div>

            {/* Text overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <p className="font-inter text-label text-ivory/60 uppercase tracking-widest mb-4">
                Next project
              </p>
              <h3 className="font-cormorant text-h2 md:text-h1 italic text-ivory transition-colors duration-300 group-hover:text-stone">
                {next.title}
              </h3>
              <p className="font-inter text-caption text-ivory/60 mt-3">{next.location}</p>
              <div className="mt-6 flex items-center gap-3 font-inter text-caption text-ivory/80 group-hover:text-ivory transition-colors">
                <span>View project</span>
                <span className="block w-5 h-px bg-current transition-all duration-400 group-hover:w-8" />
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Prev / all nav */}
      <div className="max-w-site mx-auto px-6 md:px-10 lg:px-16 py-12 flex items-center justify-between">
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="group flex items-center gap-3 font-inter text-caption text-slate hover:text-charcoal transition-colors duration-200"
          >
            <span className="block w-5 h-px bg-current transition-all duration-400 group-hover:w-8" />
            <span>Previous</span>
          </Link>
        ) : (
          <div />
        )}

        <Link
          href="/projects/residential"
          className="font-inter text-caption text-slate hover:text-charcoal transition-colors duration-200 uppercase tracking-widest text-[10px]"
        >
          All projects
        </Link>

        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="group flex items-center gap-3 font-inter text-caption text-slate hover:text-charcoal transition-colors duration-200"
          >
            <span>Next</span>
            <span className="block w-5 h-px bg-current transition-all duration-400 group-hover:w-8" />
          </Link>
        ) : (
          <div />
        )}
      </div>
    </main>
  )
}
