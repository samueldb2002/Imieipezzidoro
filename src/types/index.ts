export type ProjectCategory = 'residential' | 'hospitality' | 'in-progress'

export interface ProjectImage {
  src: string
  alt: string
  width: number
  height: number
  caption?: string
  orientation?: 'landscape' | 'portrait' | 'square'
}

export interface Project {
  id: string
  slug: string
  title: string
  subtitle: string
  category: ProjectCategory
  additionalCategories?: ProjectCategory[]
  year: number
  location: string
  area?: string
  status: 'completed' | 'ongoing'
  tags: string[]
  coverImage: ProjectImage
  heroImage: ProjectImage
  images: ProjectImage[]
  description: string
  shortDescription: string
  featured: boolean
  featuredOrder?: number
}

export interface PressItem {
  id: string
  publication: string
  title: string
  date: string
  url?: string
  excerpt: string
}

export interface TeamMember {
  name: string
  title: string
  image: ProjectImage
  bio: string
}
