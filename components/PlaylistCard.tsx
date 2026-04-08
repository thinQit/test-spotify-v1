"use client";

import Image from 'next/image'
import { Music4 } from 'lucide-react'
import { Card } from '@/components/ui/card'

interface PlaylistCardProps {
  title?: string
  mood?: string
  trackCount?: number
  duration?: string
  imageSrc?: string
}

export default function PlaylistCard({
  title = 'Night Drive Neon',
  mood = 'Chillwave',
  trackCount = 24,
  duration = '1h 38m',
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577712/site-images/hero-backgrounds/12981878.jpg',
}: Partial<PlaylistCardProps>) {
  return (
    <Card className="group overflow-hidden rounded-xl border-white/10 bg-[#191414] text-white transition-all hover:shadow-[0_0_30px_rgba(29,185,84,0.25)]">
      <div className="relative aspect-[16/10]">
        <Image src={imageSrc} alt={title} fill width={1200} height={800} unoptimized className="object-cover transition-transform duration-300 group-hover:scale-105" />
      </div>
      <div className="p-5">
        <div className="inline-flex rounded-full border border-[#1DB954]/50 bg-[#1DB954]/10 px-3 py-1 font-['Bebas_Neue'] text-lg text-[#1DB954]">
          {mood}
        </div>
        <h3 className="mt-3 font-['Anton'] text-2xl">{title}</h3>
        <div className="mt-2 flex items-center gap-4 font-['Bebas_Neue'] text-xl text-white/75">
          <span className="inline-flex items-center gap-1"><Music4 className="h-4 w-4" /> {trackCount} tracks</span>
          <span>{duration}</span>
        </div>
      </div>
    </Card>
  )
}
