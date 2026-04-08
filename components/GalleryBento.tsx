'use client'

import Image from 'next/image'
import { useState } from 'react'

interface GalleryBentoProps {
  images?: string[]
}

export default function GalleryBento({
  images = [
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771578286/site-images/events/10281208.jpg',
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771578301/site-images/events/11845552.jpg',
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771578313/site-images/events/11092507.jpg',
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771578324/site-images/events/12432504.jpg',
  ],
}: Partial<GalleryBentoProps>) {
  const [active, setActive] = useState<string | null>(null)

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {images.map((src, i) => (
          <button key={src + i} onClick={() => setActive(src)} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
            <div className="relative overflow-hidden rounded-xl">
              <Image src={src} alt="Gallery" width={900} height={700} unoptimized className="h-full w-full object-cover transition-transform duration-300 hover:scale-105" />
            </div>
          </button>
        ))}
      </div>
      {active && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={() => setActive(null)}>
          <Image src={active} alt="Active gallery image" width={1400} height={900} unoptimized className="max-h-[90vh] w-auto rounded-xl object-contain" />
        </div>
      )}
    </>
  )
}
