"use client";

import { MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TourDateRowProps {
  date?: string
  city?: string
  venue?: string
  status?: 'On Sale' | 'Few Left' | 'Sold Out'
  priceFrom?: string
}

export default function TourDateRow({
  date = 'Oct 18, 2026',
  city = 'Los Angeles, CA',
  venue = 'Neon Forum',
  status = 'On Sale',
  priceFrom = '$49',
}: Partial<TourDateRowProps>) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="font-['Anton'] text-2xl text-white">{date}</p>
        <p className="inline-flex items-center gap-1 font-['Bebas_Neue'] text-xl text-white/75"><MapPin className="h-4 w-4" /> {city} · {venue}</p>
      </div>
      <div className="flex items-center gap-3">
        <span className={cn('rounded-full px-3 py-1 font-[' + "'Bebas_Neue'" + '] text-lg', status === 'Sold Out' ? 'bg-red-500/20 text-red-300' : 'bg-[#1DB954]/15 text-[#1DB954]')}>
          {status}
        </span>
        <span className="font-['Bebas_Neue'] text-xl text-white">From {priceFrom}</span>
      </div>
    </div>
  )
}
