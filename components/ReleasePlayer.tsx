'use client'

import { Pause, Play } from 'lucide-react'
import { useState } from 'react'
import { Card } from '@/components/ui/card'

interface ReleasePlayerProps {
  title?: string
  artist?: string
  audioSrc?: string
  tracks?: { name: string; duration: string }[]
}

export default function ReleasePlayer({
  title = 'Neon Afterglow',
  artist = 'Astra Nova',
  audioSrc = '/audio/preview.mp3',
  tracks = [
    { name: 'Neon Afterglow', duration: '3:24' },
    { name: 'Starlight Static', duration: '2:58' },
    { name: 'City In Reverb', duration: '4:01' },
  ],
}: Partial<ReleasePlayerProps>) {
  const [playing, setPlaying] = useState(false)

  return (
    <Card className="rounded-xl border-white/10 bg-[#191414] p-6 text-white">
      <p className="font-['Bebas_Neue'] text-xl text-[#1DB954]">Latest Release</p>
      <h3 className="font-['Anton'] text-4xl">{title}</h3>
      <p className="font-['Bebas_Neue'] text-2xl text-white/75">{artist}</p>
      <div className="mt-5 flex items-center gap-3">
        <button onClick={() => setPlaying((v) => !v)} className="rounded-full bg-[#1DB954] p-3 text-[#191414]">
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </button>
        <audio src={audioSrc} preload="none" />
        <span className="font-['Bebas_Neue'] text-xl text-white/75">Preview UI</span>
      </div>
      <div className="mt-6 space-y-2">
        {tracks.map((track, i) => (
          <div key={track.name} className="flex items-center justify-between rounded-lg border border-white/10 px-4 py-2">
            <span className="font-['Bebas_Neue'] text-xl">{i + 1}. {track.name}</span>
            <span className="font-['Bebas_Neue'] text-xl text-white/70">{track.duration}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}
