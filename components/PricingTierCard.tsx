"use client";

import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface PricingTierCardProps {
  name?: string
  price?: string
  period?: string
  features?: string[]
  recommended?: boolean
}

export default function PricingTierCard({
  name = 'Premium Individual',
  price = '$10.99',
  period = '/month',
  features = ['Ad-free music', 'Offline downloads', 'High quality audio', 'Unlimited skips'],
  recommended = false,
}: Partial<PricingTierCardProps>) {
  return (
    <Card className={cn('rounded-xl border bg-[#191414] p-6 text-white', recommended ? 'border-[#1DB954] shadow-[0_0_30px_rgba(29,185,84,0.25)]' : 'border-white/10')}>
      {recommended && <span className="rounded-full bg-[#1DB954] px-3 py-1 font-['Bebas_Neue'] text-lg text-[#191414]">Recommended</span>}
      <h3 className="mt-4 font-['Anton'] text-3xl">{name}</h3>
      <p className="mt-2 font-['Anton'] text-4xl text-[#1DB954]">{price}<span className="font-['Bebas_Neue'] text-2xl text-white/70">{period}</span></p>
      <ul className="mt-5 space-y-2">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 font-['Bebas_Neue'] text-xl">
            <Check className="h-4 w-4 text-[#1DB954]" /> {feature}
          </li>
        ))}
      </ul>
      <Button className="mt-6 w-full rounded-lg bg-[#1DB954] text-[#191414] hover:bg-[#1DB954]/90">Choose Plan</Button>
    </Card>
  )
}
