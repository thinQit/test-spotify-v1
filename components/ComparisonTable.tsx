"use client";

import { Check, Minus } from 'lucide-react'

interface ComparisonTableProps {
  rows?: { feature: string; free: boolean; premium: boolean; family: boolean }[]
}

export default function ComparisonTable({
  rows = [
    { feature: 'Ad-free music', free: false, premium: true, family: true },
    { feature: 'Offline downloads', free: false, premium: true, family: true },
    { feature: 'Unlimited skips', free: false, premium: true, family: true },
  ],
}: Partial<ComparisonTableProps>) {
  return (
    <div className="overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full min-w-[640px] bg-[#191414] text-white">
        <thead>
          <tr className="border-b border-white/10 font-['Anton'] text-xl">
            <th className="p-4 text-left">Feature</th>
            <th className="p-4">Free</th>
            <th className="p-4 text-[#1DB954]">Premium</th>
            <th className="p-4">Family</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.feature} className="border-b border-white/10 font-['Bebas_Neue'] text-2xl">
              <td className="p-4">{row.feature}</td>
              <td className="p-4 text-center">{row.free ? <Check className="mx-auto h-5 w-5 text-[#1DB954]" /> : <Minus className="mx-auto h-5 w-5 text-white/50" />}</td>
              <td className="p-4 text-center">{row.premium ? <Check className="mx-auto h-5 w-5 text-[#1DB954]" /> : <Minus className="mx-auto h-5 w-5 text-white/50" />}</td>
              <td className="p-4 text-center">{row.family ? <Check className="mx-auto h-5 w-5 text-[#1DB954]" /> : <Minus className="mx-auto h-5 w-5 text-white/50" />}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
