import type { Metadata } from 'next'
import { getProjectsByCategory } from '@/data/projects'
import ProjectGrid from '@/components/projects/ProjectGrid'

export const metadata: Metadata = {
  title: 'Residential',
  description: 'Private homes, apartments, and estates designed around the lives of those who inhabit them.',
}

export default function ResidentialPage() {
  const projects = getProjectsByCategory('residential')
  return <ProjectGrid projects={projects} category="residential" />
}
