import { cn } from '@/lib/utils'

interface DividerProps {
  className?: string
  vertical?: boolean
}

export default function Divider({ className, vertical = false }: DividerProps) {
  if (vertical) {
    return <div className={cn('w-px bg-mist self-stretch', className)} />
  }
  return <div className={cn('w-full h-px bg-mist', className)} />
}
