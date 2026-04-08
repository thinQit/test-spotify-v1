'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

interface ContactFormProps {
  title?: string
}

export default function ContactForm({ title = 'Contact Spotify Music Team' }: Partial<ContactFormProps>) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState('support')
  const [message, setMessage] = useState('')
  const [feedback, setFeedback] = useState('')

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email.includes('@') || message.length < 10) {
      setFeedback('Please complete all fields with valid details.')
      return
    }
    setFeedback('Message sent successfully. We will reply soon.')
    setName('')
    setEmail('')
    setTopic('support')
    setMessage('')
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-white/10 bg-[#191414] p-6 text-white">
      <h3 className="font-['Anton'] text-3xl">{title}</h3>
      <div>
        <Label className="font-['Bebas_Neue'] text-xl">Name</Label>
        <Input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 border-white/20 bg-white/5 text-white" />
      </div>
      <div>
        <Label className="font-['Bebas_Neue'] text-xl">Email</Label>
        <Input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 border-white/20 bg-white/5 text-white" />
      </div>
      <div>
        <Label className="font-['Bebas_Neue'] text-xl">Topic</Label>
        <Select value={topic} onValueChange={setTopic}>
          <SelectTrigger className="mt-1 border-white/20 bg-white/5 text-white">
            <SelectValue placeholder="Select topic" />
          </SelectTrigger>
          <SelectContent className="border-white/20 bg-[#191414] text-white">
            <SelectItem value="support">Account Support</SelectItem>
            <SelectItem value="premium">Premium Billing</SelectItem>
            <SelectItem value="artist">Artist Inquiry</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label className="font-['Bebas_Neue'] text-xl">Message</Label>
        <Textarea value={message} onChange={(e) => setMessage(e.target.value)} className="mt-1 min-h-[120px] border-white/20 bg-white/5 text-white" />
      </div>
      <Button type="submit" className="bg-[#1DB954] text-[#191414] hover:bg-[#1DB954]/90">Send Message</Button>
      {feedback && <p className="font-['Bebas_Neue'] text-xl text-white/80">{feedback}</p>}
    </form>
  )
}
