import type { Metadata } from 'next'
import { getProjectsByCategory } from '@/data/projects'
import ProjectGrid from '@/components/projects/ProjectGrid'

export const metadata: Metadata = {
  title: 'Hospitality',
  description: 'Hotels, Gyms, and Wellness where material intelligence meets the art of welcome.',
}

export default function HospitalityPage() {
  const projects = getProjectsByCategory('hospitality')
  return <ProjectGrid projects={projects} category="hospitality" />
}
