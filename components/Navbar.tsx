'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Menu, Music2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface NavbarProps {
  brand?: string
  links?: { label: string; href: string }[]
  ctaLabel?: string
  ctaHref?: string
  transparentOnHero?: boolean
}

export default function Navbar({
  brand = 'Spotify Vibes',
  links = [
    { label: 'Playlists', href: '#playlists' },
    { label: 'Artists', href: '#artists' },
    { label: 'Plans', href: '#pricing' },
    { label: 'Download', href: '#download' },
  ],
  ctaLabel = 'Get Premium',
  ctaHref = '#pricing',
  transparentOnHero = true,
}: Partial<NavbarProps>) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 z-50 w-full transition-all duration-300',
        transparentOnHero && !scrolled ? 'bg-transparent' : 'bg-[#191414]/95 backdrop-blur-md border-b border-white/10'
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 text-white">
          <Music2 className="h-6 w-6 text-[#1DB954]" />
          <span className="font-['Anton'] text-2xl tracking-wide">{brand}</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link key={link.label} href={link.href} className="font-['Bebas_Neue'] text-xl tracking-wide text-white/85 hover:text-white">
              {link.label}
            </Link>
          ))}
          <Button asChild className="rounded-lg bg-[#1DB954] px-6 py-3 text-[#191414] hover:bg-[#18a64a]">
            <Link href={ctaHref}>{ctaLabel}</Link>
          </Button>
        </div>

        <button
          className="flex items-center text-white md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-white/10 bg-[#191414] px-4 py-6 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link key={link.label} href={link.href} className="font-['Bebas_Neue'] text-xl text-white/85">
                {link.label}
              </Link>
            ))}
            <Button asChild className="rounded-lg bg-[#1DB954] px-6 py-3 text-[#191414] hover:bg-[#18a64a]">
              <Link href={ctaHref}>{ctaLabel}</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
