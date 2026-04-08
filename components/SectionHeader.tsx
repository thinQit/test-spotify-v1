"use client";

import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  title?: string
  subtitle?: string
  align?: 'left' | 'center'
}

export default function SectionHeader({
  title = 'Featured Section',
  subtitle = 'Curated sounds, bold visuals, premium experiences.',
  align = 'left',
}: Partial<SectionHeaderProps>) {
  return (
    <div className={cn('mb-10', align === 'center' ? 'text-center' : 'text-left')}>
      <h2 className="font-['Anton'] text-4xl uppercase leading-tight text-white md:text-5xl">{title}</h2>
      <p className="mt-3 max-w-2xl font-['Bebas_Neue'] text-2xl tracking-wide text-white/75">{subtitle}</p>
    </div>
  )
}
