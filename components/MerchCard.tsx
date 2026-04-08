"use client";

import Image from 'next/image'
import { Card } from '@/components/ui/card'

interface MerchCardProps {
  name?: string
  badge?: 'Limited' | 'New' | 'Bestseller'
  price?: string
  details?: string
  imageSrc?: string
}

export default function MerchCard({
  name = 'Neon Tour Hoodie',
  badge = 'Bestseller',
  price = '$79',
  details = 'Heavyweight cotton · Oversized fit',
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771576893/site-images/corporate/10041276.jpg',
}: Partial<MerchCardProps>) {
  return (
    <Card className="overflow-hidden rounded-xl border-white/10 bg-[#191414] text-white">
      <div className="relative aspect-square">
        <Image src={imageSrc} alt={name} fill width={800} height={800} unoptimized className="object-cover" />
      </div>
      <div className="p-5">
        <span className="rounded-full bg-[#1DB954]/15 px-3 py-1 font-['Bebas_Neue'] text-lg text-[#1DB954]">{badge}</span>
        <h3 className="mt-3 font-['Anton'] text-2xl">{name}</h3>
        <p className="font-['Bebas_Neue'] text-xl text-white/70">{details}</p>
        <p className="mt-2 font-['Anton'] text-2xl text-[#1DB954]">{price}</p>
      </div>
    </Card>
  )
}
