import { cn } from '@/lib/utils'

interface SectionLabelProps {
  children: React.ReactNode
  className?: string
  accent?: boolean
}

export default function SectionLabel({
  children,
  className,
  accent = false,
}: SectionLabelProps) {
  return (
    <span
      className={cn(
        'font-inter text-label font-medium uppercase tracking-[0.15em]',
        accent ? 'text-copper' : 'text-slate',
        className
      )}
    >
      {children}
    </span>
  )
}
