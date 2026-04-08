'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface NewsletterFormProps {
  title?: string
  consentText?: string
}

export default function NewsletterForm({
  title = 'Get New Drops First',
  consentText = 'By subscribing, you agree to receive Spotify music updates and offers.',
}: Partial<NewsletterFormProps>) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.includes('@')) return setError('Enter a valid email address.')
    setError('')
    setEmail('')
  }

  return (
    <form onSubmit={submit} className="rounded-xl border border-white/10 bg-[#191414] p-6 text-white">
      <h3 className="font-['Anton'] text-3xl">{title}</h3>
      <div className="mt-4 flex flex-col gap-3 md:flex-row">
        <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="border-white/20 bg-white/5 text-white" />
        <Button type="submit" className="bg-[#1DB954] text-[#191414] hover:bg-[#1DB954]/90">Subscribe</Button>
      </div>
      {error && <p className="mt-2 font-['Bebas_Neue'] text-xl text-red-300">{error}</p>}
      <p className="mt-3 font-['Bebas_Neue'] text-xl text-white/70">{consentText}</p>
    </form>
  )
}
