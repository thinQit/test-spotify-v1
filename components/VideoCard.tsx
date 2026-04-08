'use client'

import Image from 'next/image'
import { Play, X } from 'lucide-react'
import { useState } from 'react'
import { Card } from '@/components/ui/card'

interface VideoCardProps {
  title?: string
  tag?: string
  duration?: string
  imageSrc?: string
}

export default function VideoCard({
  title = 'Skyline Lights (Official Video)',
  tag = 'Music Video',
  duration = '4:12',
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771578276/site-images/events/10360900.jpg',
}: Partial<VideoCardProps>) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Card onClick={() => setOpen(true)} className="group cursor-pointer overflow-hidden rounded-xl border-white/10 bg-[#191414] text-white">
        <div className="relative aspect-video">
          <Image src={imageSrc} alt={title} fill width={1280} height={720} unoptimized className="object-cover transition-transform duration-300 group-hover:scale-105" />
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <Play className="h-12 w-12 text-white" />
          </div>
        </div>
        <div className="p-4">
          <p className="font-['Bebas_Neue'] text-lg text-[#1DB954]">{tag} · {duration}</p>
          <h3 className="font-['Anton'] text-2xl">{title}</h3>
        </div>
      </Card>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4">
          <div className="relative w-full max-w-3xl rounded-xl border border-white/15 bg-[#191414] p-4">
            <button className="absolute right-3 top-3 text-white" onClick={() => setOpen(false)}><X className="h-5 w-5" /></button>
            <div className="aspect-video w-full rounded-lg border border-white/10 bg-black/40 p-6 text-center text-white/80 font-['Bebas_Neue'] text-2xl">
              Lightbox Preview: {title}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
