import { Project, ProjectCategory } from '@/types'

export const projects: Project[] = [
  // ─── RESIDENTIAL ───────────────────────────────────────────────────────────
  {
    id: 'renessence',
    slug: 'renessence',
    title: 'Renessence',
    subtitle: 'Wellness Centre',
    category: 'hospitality',
    year: 2026,
    location: 'Amsterdam, Netherlands',
    area: '320 sqm',
    status: 'completed',
    tags: ['Wellness', 'Renovation', 'Amsterdam'],
    featured: true,
    featuredOrder: 1,
    shortDescription: 'An Amsterdam based wellness center.',
    description:
      'An Amsterdam based wellness center. Renessence delivered a complete renovation centred on calm, refinement, and sensory experience. The design was guided by the belief that a wellness environment should do more than function beautifully; it should immediately slow the pace, soften the atmosphere, and invite stillness. From the spatial layout to the lighting, from bespoke detailing to the finish of every transition, each intervention was designed to contribute to a harmonious wellness setting where architecture, materiality, and atmosphere come together seamlessly. The result is a spa that conveys understated luxury and is designed to restore both body and mind.',
    coverImage: {
      src: '/images/renessence/01.jpg',
      alt: 'Renessence — curved terracotta sofa beneath arched concrete columns',
      width: 1200,
      height: 630,
      orientation: 'landscape',
    },
    heroImage: {
      src: '/images/renessence/01.jpg',
      alt: 'Renessence — lounge with curved sofa and arched columns',
      width: 1200,
      height: 630,
      orientation: 'landscape',
    },
    images: [
      {
        src: '/images/renessence/02.jpg',
        alt: 'White plastered interior with wooden staircase and arched shelving',
        width: 1200,
        height: 630,
        caption: 'Reception — oak stair, arched display',
        orientation: 'landscape',
      },
      {
        src: '/images/renessence/05.jpg',
        alt: 'Main wellness space with arched shelving niches, plants and dark oak table',
        width: 2560,
        height: 1697,
        caption: 'Treatment hall — arched niches, bespoke joinery',
        orientation: 'landscape',
      },
      {
        src: '/images/renessence/new_02.jpg',
        alt: 'Arched doorway framing staircase with oak shelving and towels',
        width: 1442,
        height: 2560,
        caption: 'Corridor — arched threshold, oak stair',
        orientation: 'portrait',
      },
      {
        src: '/images/renessence/new_03.jpg',
        alt: 'Open oak staircase with white linen towels on built-in shelves',
        width: 2000,
        height: 1250,
        caption: 'Staircase — open oak, linen towels',
        orientation: 'landscape',
      },
    ],
  },
  {
    id: 'clubsportive',
    slug: 'clubsportive',
    title: 'Clubsportive',
    subtitle: 'Luxury Gym',
    category: 'hospitality',
    year: 2023,
    location: 'Amsterdam, Netherlands',
    area: '240 sqm',
    status: 'completed',
    tags: ['Luxury Gym', 'Renovation', 'Amsterdam'],
    featured: true,
    featuredOrder: 2,
    shortDescription: 'An Amsterdam based Luxury gym.',
    description:
      'For the renovation of Clubsportive Amsterdam Zuidas, the ambition was to create a high-performance fitness environment defined by clarity, atmosphere, and spatial impact. The project was conceived as more than a gym renovation; it was designed as a complete reworking of the member experience, where training, recovery, and hospitality come together within one cohesive architectural language. The existing spaces were restructured and refined through a strong palette of dark finishes, mirrored surfaces, warm timber accents, polished concrete, and carefully integrated lighting. Throughout the club, each intervention was aimed at balancing intensity with sophistication, resulting in an environment that feels both powerful and precise.',
    coverImage: {
      src: '/images/clubsportive/03.jpg',
      alt: 'Clubsportive Amsterdam — training floor with dark finishes',
      width: 2000,
      height: 1338,
      orientation: 'landscape',
    },
    heroImage: {
      src: '/images/clubsportive/03.jpg',
      alt: 'Clubsportive Amsterdam — training floor with dark finishes',
      width: 2000,
      height: 1338,
      orientation: 'landscape',
    },
    images: [
      {
        src: '/images/clubsportive/04.webp',
        alt: 'Clubsportive Amsterdam — indoor pool with swimmer mural',
        width: 3840,
        height: 2160,
        caption: 'Pool — integrated lighting',
        orientation: 'landscape',
      },
      {
        src: '/images/clubsportive/01.webp',
        alt: 'Clubsportive interior — portrait view',
        width: 1891,
        height: 2162,
        caption: 'Interior — bespoke detailing',
        orientation: 'portrait',
      },
      {
        src: '/images/clubsportive/02.webp',
        alt: 'Panoramic view of the gym floor',
        width: 3840,
        height: 1492,
        caption: 'Gym floor — full panorama',
        orientation: 'landscape',
      },
      {
        src: '/images/clubsportive/06.jpg',
        alt: 'Clubsportive — cardio and training zone',
        width: 1602,
        height: 1068,
        caption: 'Cardio zone — precision lighting',
        orientation: 'landscape',
      },
    ],
  },
  {
    id: 'villa-warmond',
    slug: 'villa-warmond',
    title: 'Villa Warmond',
    subtitle: 'Private Residence',
    category: 'residential',
    additionalCategories: ['in-progress'],
    year: 2025,
    location: 'Warmond, Netherlands',
    area: '410 sqm',
    status: 'ongoing',
    tags: ['Residential', 'Netherlands', 'Renovation'],
    featured: true,
    featuredOrder: 5,
    shortDescription: 'A retreat that dissolves the boundary between inside and water.',
    description:
      'For this private residence in Warmond, the renovation was approached as a complete transformation of atmosphere, flow, and material balance. The ambition was to create a home that feels refined and contemporary, while maintaining the warmth and ease expected of a family residence. The interior was reimagined through a calm palette of natural oak, soft stone surfaces, tailored wall finishes, bronze-toned steel detailing, and carefully integrated lighting. Generous sightlines, custom joinery, and precisely framed transitions bring clarity and cohesion to the spaces, while large windows draw daylight deep into the home and strengthen the connection bet.',
    coverImage: {
      src: '/images/villa-warmond/01.jpg',
      alt: 'Villa Warmond — dark kitchen with glossy cabinets and marble floors',
      width: 1340,
      height: 893,
      orientation: 'landscape',
    },
    heroImage: {
      src: '/images/villa-warmond/05.jpg',
      alt: 'Villa Warmond — exterior view of the villa with garden',
      width: 1340,
      height: 893,
      orientation: 'landscape',
    },
    images: [
      {
        src: '/images/villa-warmond/02.jpeg',
        alt: 'Bright living room with built-in window bench, large windows and garden doors',
        width: 1440,
        height: 810,
        caption: 'Living — window bench, steel-framed doors',
        orientation: 'landscape',
      },
      {
        src: '/images/villa-warmond/03.jpg',
        alt: 'Kitchen with white marble island and natural oak cabinetry',
        width: 1340,
        height: 893,
        caption: 'Kitchen — white marble island, oak cabinetry',
        orientation: 'landscape',
      },
      {
        src: '/images/villa-warmond/04.jpg',
        alt: 'Living room with large windows and built-in window bench',
        width: 1340,
        height: 893,
        caption: 'Living — window bench, generous daylighting',
        orientation: 'landscape',
      },
      {
        src: '/images/villa-warmond/05.jpg',
        alt: 'Exterior of Villa Warmond with garden and terraces',
        width: 1340,
        height: 893,
        caption: 'Exterior — garden and terrace',
        orientation: 'landscape',
      },
    ],
  },
  {
    id: 'house-on-the-dyke',
    slug: 'house-on-the-dyke',
    title: 'House on the Dyke',
    subtitle: 'Private Residence',
    category: 'residential',
    year: 2025,
    location: 'Amstelveen, Netherlands',
    area: '185 sqm',
    status: 'completed',
    tags: ['Residential', 'Netherlands', 'Renovation'],
    featured: true,
    featuredOrder: 6,
    shortDescription: 'A house that closes the gap between nature and water.',
    description:
      'For this private residence on the Amsteldijk, the renovation was approached as a complete refinement of space, light, and livability. The ambition was to create a home that feels calm and contemporary, while bringing greater clarity, openness, and cohesion to everyday family life. The interior was reimagined through a restrained palette of soft neutrals, natural stone, warm wood flooring, dark architectural accents, and carefully integrated glazing. Generous openings, bespoke kitchen elements, and framed sightlines create a strong sense of continuity throughout the house, while large windows connect the interior to the surrounding garden and bring daylight deep into the living spaces.',
    coverImage: {
      src: '/images/house-on-the-dyke/04.jpg',
      alt: 'House on the Dyke — open kitchen and living with garden view',
      width: 1440,
      height: 960,
      orientation: 'landscape',
    },
    heroImage: {
      src: '/images/house-on-the-dyke/04.jpg',
      alt: 'House on the Dyke — open kitchen and living with garden view',
      width: 1440,
      height: 960,
      orientation: 'landscape',
    },
    images: [
      {
        src: '/images/house-on-the-dyke/01.jpg',
        alt: 'Dark floating staircase with glass railing and skylight',
        width: 640,
        height: 960,
        caption: 'Staircase — steel treads, glass balustrade',
        orientation: 'portrait',
      },
      {
        src: '/images/house-on-the-dyke/02.jpg',
        alt: 'Overhead view of stairwell with glass railing',
        width: 1000,
        height: 667,
        caption: 'Stairwell — overhead view',
        orientation: 'landscape',
      },
      {
        src: '/images/house-on-the-dyke/03.jpg',
        alt: 'Kitchen with marble island looking into dining room through steel-framed doors',
        width: 1440,
        height: 960,
        caption: 'Kitchen — marble island, dining beyond',
        orientation: 'landscape',
      },
      {
        src: '/images/house-on-the-dyke/05.jpg',
        alt: 'Living room with grand piano, fireplace and garden view',
        width: 1440,
        height: 960,
        caption: 'Living — grand piano, bespoke fireplace',
        orientation: 'landscape',
      },
    ],
  },

  // ─── HOSPITALITY ───────────────────────────────────────────────────────────
  {
    id: 'trainmore-slotervaart',
    slug: 'trainmore-slotervaart',
    title: 'Trainmore Slotervaart',
    subtitle: 'Gym',
    category: 'hospitality',
    year: 2025,
    location: 'Amsterdam, Netherlands',
    area: '1,800 sqm',
    status: 'completed',
    tags: ['Gym', 'Renovation', 'Amsterdam'],
    featured: true,
    featuredOrder: 3,
    shortDescription: 'An Amsterdam based gym.',
    description:
      'For the building of TrainMore Slotervaart, the ambition was to create a bold, high-energy fitness environment with a clear architectural identity. The project was approached as more than an upgrade of the existing club; it was conceived as a complete transformation of space, atmosphere, and member experience. The interior was reworked through a disciplined palette of dark finishes, exposed ceilings, graphic surfaces, and sharply integrated linear lighting. Large glazed façades bring daylight deep into the club, while strong contrasts, reflective elements, and striking red accents reinforce the distinctly urban character of the space. Every intervention was designed to support both visual impact and everyday functionality.',
    coverImage: {
      src: '/images/trainmore-slotervaart/01.webp',
      alt: 'Trainmore Slotervaart — training floor with red track and linear lighting',
      width: 1280,
      height: 810,
      orientation: 'landscape',
    },
    heroImage: {
      src: '/images/trainmore-slotervaart/01.webp',
      alt: 'Trainmore Slotervaart — training floor with red track and linear lighting',
      width: 1280,
      height: 810,
      orientation: 'landscape',
    },
    images: [
      {
        src: '/images/trainmore-slotervaart/02.webp',
        alt: 'Large open gym floor with treadmills and weight racks',
        width: 1280,
        height: 810,
        caption: 'Gym floor — treadmills and weights',
        orientation: 'landscape',
      },
      {
        src: '/images/trainmore-slotervaart/04.webp',
        alt: 'Strength training area with dark finishes and dramatic lighting',
        width: 1170,
        height: 1005,
        caption: 'Strength zone — dark palette, precision lighting',
        orientation: 'landscape',
      },
      {
        src: '/images/trainmore-slotervaart/05.jpg',
        alt: 'Treadmill row with timber wall and BELIEVE graphic',
        width: 1170,
        height: 1005,
        caption: 'Cardio — timber accent wall',
        orientation: 'landscape',
      },
    ],
  },
  {
    id: 'trainmore-singel',
    slug: 'trainmore-singel',
    title: 'Trainmore Singel',
    subtitle: 'Gym',
    category: 'hospitality',
    year: 2018,
    location: 'Amsterdam, Netherlands',
    area: '2,400 sqm',
    status: 'completed',
    tags: ['Gym', 'Renovation', 'Amsterdam'],
    featured: false,
    shortDescription: 'An Amsterdam based gym.',
    description:
      'For the renovation of TrainMore Singel, the ambition was to create a fitness environment where heritage architecture and contemporary performance are brought together in one bold, cohesive identity. Set within a characterful Amsterdam building, the project was approached as a transformation of both atmosphere and experience, preserving the strength of the original structure while introducing a distinctly modern training environment.\n\nThe interior was reimagined through a powerful palette of dark finishes, integrated linear lighting, reflective surfaces, and graphic accents, carefully balanced against the rhythm and presence of the existing architectural shell. Historic columns, generous volumes, and original proportions give the club a strong spatial character, while the new interventions introduce clarity, intensity, and a sharper metropolitan edge.',
    coverImage: {
      src: '/images/trainmore-singel/01.webp',
      alt: 'Trainmore Singel — heritage columns with diagonal lighting',
      width: 3840,
      height: 2160,
      orientation: 'landscape',
    },
    heroImage: {
      src: '/images/trainmore-singel/01.webp',
      alt: 'Trainmore Singel — heritage columns with diagonal lighting',
      width: 3840,
      height: 2160,
      orientation: 'landscape',
    },
    images: [
      {
        src: '/images/trainmore-singel/02.webp',
        alt: 'Dark strength training floor with Hammer Strength equipment',
        width: 1280,
        height: 810,
        caption: 'Strength floor — dark palette, linear lighting',
        orientation: 'landscape',
      },
      {
        src: '/images/trainmore-singel/05.jpg',
        alt: 'Locker room with black lockers and pink accent details',
        width: 1000,
        height: 667,
        caption: 'Changing room — black joinery, pink accents',
        orientation: 'landscape',
      },
    ],
  },

  // ─── IN PROGRESS ───────────────────────────────────────────────────────────
  {
    id: 'trainmore-buitenveldert',
    slug: 'trainmore-buitenveldert',
    title: 'Trainmore Buitenveldert',
    subtitle: 'Gym',
    category: 'hospitality',
    year: 2025,
    location: 'Buitenveldert, Netherlands',
    area: '680 sqm',
    status: 'completed',
    tags: ['Gym', 'New Build', 'Amsterdam'],
    featured: true,
    featuredOrder: 4,
    shortDescription: 'A new-build fitness club conceived from the ground up as a complete urban training destination.',
    description:
      'For TrainMore Buitenveldert, the project was conceived and realised from the ground up as a complete new-build fitness destination. From the outset, the ambition was to create a club with a strong architectural identity — one that brings together performance, atmosphere, and member experience within a clear and cohesive design language. The space was developed through a bold palette of dark finishes, integrated linear lighting, industrial detailing, and expansive glazing. Every element was considered as part of a complete spatial concept, from the arrival sequence and open training floor to the changing areas and social zones. Strong contrasts, clean lines, and carefully choreographed lighting give the club a distinctly urban character while reinforcing clarity, energy, and flow throughout.',
    coverImage: {
      src: '/images/trainmore-buitenveldert/01.jpg',
      alt: 'Trainmore Buitenveldert — training floor',
      width: 1280,
      height: 853,
      orientation: 'landscape',
    },
    heroImage: {
      src: '/images/trainmore-buitenveldert/01.jpg',
      alt: 'Trainmore Buitenveldert — training floor',
      width: 1280,
      height: 853,
      orientation: 'landscape',
    },
    images: [
      {
        src: '/images/trainmore-buitenveldert/02.jpg',
        alt: 'Trainmore Buitenveldert — gym floor detail',
        width: 1280,
        height: 853,
        caption: 'Training floor — dark palette, linear lighting',
        orientation: 'landscape',
      },
      {
        src: '/images/trainmore-buitenveldert/03.jpg',
        alt: 'Trainmore Buitenveldert — strength zone',
        width: 1280,
        height: 853,
        caption: 'Strength zone — industrial detailing',
        orientation: 'landscape',
      },
    ],
  },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getProjectBySlug(slug: string): Project | null {
  return projects.find((p) => p.slug === slug) ?? null
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return projects.filter(
    (p) => p.category === category || p.additionalCategories?.includes(category)
  )
}

export function getFeaturedProjects(): Project[] {
  return projects
    .filter((p) => p.featured)
    .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99))
}

export function getAdjacentProjects(
  slug: string
): { prev: Project | null; next: Project | null } {
  const index = projects.findIndex((p) => p.slug === slug)
  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  }
}

export const categoryMeta: Record<
  ProjectCategory,
  { label: string; title: string; description: string }
> = {
  residential: {
    label: 'Residential',
    title: 'Residential',
    description:
      'Private homes, apartments, and estates designed around the lives of those who inhabit them.',
  },
  hospitality: {
    label: 'Commercial',
    title: 'Commercial',
    description:
      'Hotels, Gyms, and Wellness where material intelligence meets the art of welcome.',
  },
  'in-progress': {
    label: 'In Progress',
    title: 'In Progress',
    description: 'Work currently in design development, planning, or construction.',
  },
}
