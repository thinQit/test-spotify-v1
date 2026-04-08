"use client";

import Image from 'next/image'
import { Headphones } from 'lucide-react'
import { Card } from '@/components/ui/card'

interface ArtistCardProps {
  name?: string
  genre?: string
  monthlyListeners?: string
  topTracks?: string[]
  imageSrc?: string
}

export default function ArtistCard({
  name = 'Astra Nova',
  genre = 'Electro Pop',
  monthlyListeners = '12.4M monthly listeners',
  topTracks = ['Midnight Echo', 'Chrome Heart', 'Skyline Lights'],
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577321/site-images/team-people/1181622.jpg',
}: Partial<ArtistCardProps>) {
  return (
    <Card className="overflow-hidden rounded-xl border-white/10 bg-[#191414] text-white">
      <div className="relative aspect-[4/3]">
        <Image src={imageSrc} alt={name} fill width={900} height={700} unoptimized className="object-cover" />
      </div>
      <div className="p-5">
        <h3 className="font-['Anton'] text-3xl">{name}</h3>
        <p className="font-['Bebas_Neue'] text-xl text-[#1DB954]">{genre}</p>
        <p className="mt-2 inline-flex items-center gap-2 font-['Bebas_Neue'] text-xl text-white/75">
          <Headphones className="h-4 w-4" /> {monthlyListeners}
        </p>
        <ul className="mt-4 space-y-1 font-['Bebas_Neue'] text-xl text-white/90">
          {topTracks.map((track) => (
            <li key={track}>• {track}</li>
          ))}
        </ul>
      </div>
    </Card>
  )
}
