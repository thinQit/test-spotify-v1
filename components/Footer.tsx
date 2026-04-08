"use client";

import Link from 'next/link'
import { Instagram, Music2, Youtube } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FooterProps {
  variant?: 'columns' | 'minimal' | 'cta'
  brand?: string
}

export default function Footer({ variant = 'columns', brand = 'Spotify Vibes' }: Partial<FooterProps>) {
  return (
    <footer className="border-t border-white/10 bg-[#191414] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        {variant === 'minimal' && (
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="font-['Bebas_Neue'] text-xl tracking-wide text-white/75">© 2026 {brand}. All rights reserved.</p>
            <div className="flex gap-4 text-white/80">
              <Instagram className="h-5 w-5" />
              <Youtube className="h-5 w-5" />
            </div>
          </div>
        )}

        {variant === 'cta' && (
          <div className="rounded-xl border border-[#1DB954]/40 bg-white/5 p-8 text-center">
            <h3 className="font-['Anton'] text-3xl">Feel Every Beat. Stream Premium.</h3>
            <p className="mt-2 font-['Bebas_Neue'] text-xl text-white/80">Ad-free, offline, and studio-grade vibes.</p>
          </div>
        )}

        {variant === 'columns' && (
          <div className={cn('grid gap-10 md:grid-cols-4')}>
            <div>
              <div className="flex items-center gap-2">
                <Music2 className="h-6 w-6 text-[#1DB954]" />
                <span className="font-['Anton'] text-2xl">{brand}</span>
              </div>
              <p className="mt-3 font-['Bebas_Neue'] text-xl text-white/75">Dark mode soundscapes for every mood.</p>
            </div>
            <div>
              <h4 className="font-['Anton'] text-xl">Explore</h4>
              <div className="mt-3 space-y-2 font-['Bebas_Neue'] text-xl text-white/80">
                <Link href="#playlists" className="block hover:text-[#1DB954]">
                  Playlists
                </Link>
                <Link href="#artists" className="block hover:text-[#1DB954]">
                  Artists
                </Link>
                <Link href="#pricing" className="block hover:text-[#1DB954]">
                  Plans
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-['Anton'] text-xl">Company</h4>
              <div className="mt-3 space-y-2 font-['Bebas_Neue'] text-xl text-white/80">
                <Link href="#" className="block hover:text-[#1DB954]">
                  About
                </Link>
                <Link href="#" className="block hover:text-[#1DB954]">
                  Careers
                </Link>
                <Link href="#" className="block hover:text-[#1DB954]">
                  Contact
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-['Anton'] text-xl">Follow</h4>
              <div className="mt-3 flex gap-4 text-white/80">
                <Instagram className="h-6 w-6" />
                <Youtube className="h-6 w-6" />
              </div>
            </div>
          </div>
        )}
      </div>
    </footer>
  )
}
