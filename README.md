# Atelier — Interior Design Portfolio

A high-end editorial interior design portfolio built with Next.js 14, TypeScript, and Tailwind CSS. Inspired by the quiet luxury aesthetic of studios like nicemakers.com.

## Design Philosophy

The site is designed to feel **quiet, luxurious, and editorial** — a space where the work speaks for itself. Key principles:

- **Restrained typography**: Cormorant Garamond for display/headings (ultra-refined serif), Inter for body/UI
- **Warm neutral palette**: Ivory backgrounds, no pure whites or blacks, copper as a single accent
- **Generous whitespace**: Large section padding, images that breathe
- **Slow animations**: 0.6–0.9s transitions, editorial easing curves
- **Image-first**: The homepage gallery is the first thing seen — no hero text

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v3 |
| Animation | Framer Motion v11 |
| Fonts | Cormorant Garamond + Inter (via next/font/google) |
| Images | next/image + picsum.photos (deterministic seeds) |
| Utilities | clsx + tailwind-merge |

## Project Structure

```
src/
├── app/                         # Next.js App Router pages
│   ├── layout.tsx               # Root layout: fonts, header, footer
│   ├── page.tsx                 # Homepage
│   ├── about/page.tsx           # About page
│   ├── press/page.tsx           # Press coverage
│   ├── contact/page.tsx         # Contact form
│   └── projects/
│       ├── residential/page.tsx # Residential category
│       ├── hospitality/page.tsx # Hospitality category
│       ├── in-progress/page.tsx # In-progress category
│       └── [slug]/page.tsx      # Individual project detail
├── components/
│   ├── layout/                  # Header, Footer, PageTransition
│   ├── home/                    # HeroGallery, HomepageIntro, FeaturedProject
│   ├── projects/                # ProjectCard, ProjectGrid, ProjectHero, etc.
│   └── ui/                      # AnimatedImage, SectionLabel, RevealText, etc.
├── data/
│   ├── projects.ts              # 12 mock projects with full metadata
│   └── press.ts                 # 10 mock press items
├── hooks/
│   └── useScrollDirection.ts    # Header hide/show on scroll
├── lib/
│   ├── animations.ts            # Reusable Framer Motion variants
│   └── utils.ts                 # cn() and helpers
└── types/
    └── index.ts                 # TypeScript interfaces
```

## Pages

| Route | Description |
|---|---|
| `/` | Homepage with editorial image gallery + featured projects |
| `/projects/residential` | Residential category grid (4 projects) |
| `/projects/hospitality` | Hospitality category grid (4 projects) |
| `/projects/in-progress` | In-progress category grid (4 projects) |
| `/projects/[slug]` | Individual project detail with full gallery |
| `/about` | Studio story, values, and team |
| `/press` | Press coverage list |
| `/contact` | Contact form and studio info |

## Color Palette

| Token | Value | Usage |
|---|---|---|
| `ivory` | `#F9F7F4` | Page background |
| `stone` | `#E8E4DF` | Subtle borders, hover tints |
| `mist` | `#D4CFC9` | Dividers, decorative rules |
| `slate` | `#8C8580` | Secondary text, labels |
| `charcoal` | `#2C2825` | Primary body text |
| `ink` | `#1A1714` | Display headlines |
| `copper` | `#A67B5B` | Accent (hover states, active nav) |

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Mock Data

All project images are sourced from [picsum.photos](https://picsum.photos) using deterministic seeds based on project slugs. This ensures consistent images across development sessions.

Image URL pattern:
```
https://picsum.photos/seed/{slug}-{suffix}/{width}/{height}
```

To replace with real images, update the `src` fields in `src/data/projects.ts` and reconfigure `next.config.js` with the appropriate image host.

## Extending the Site

### Adding a project
1. Add a new entry to the `projects` array in `src/data/projects.ts`
2. Follow the `Project` type interface defined in `src/types/index.ts`
3. Set `featured: true` and a `featuredOrder` to appear on the homepage

### Adding a press item
1. Add a new entry to the `pressItems` array in `src/data/press.ts`

### Updating the color palette
Edit `tailwind.config.ts` — all colors are defined as Tailwind custom tokens.

### Adding fonts
Replace the `Cormorant_Garamond` and/or `Inter` imports in `src/app/layout.tsx` with any font from `next/font/google`.
