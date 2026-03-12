import type { Metadata } from 'next'
import { getProjectsByCategory } from '@/data/projects'
import ProjectGrid from '@/components/projects/ProjectGrid'

export const metadata: Metadata = {
  title: 'In Progress',
  description: 'Work currently in design development, planning, or construction.',
}

export default function InProgressPage() {
  const projects = getProjectsByCategory('in-progress')
  return <ProjectGrid projects={projects} category="in-progress" />
}
