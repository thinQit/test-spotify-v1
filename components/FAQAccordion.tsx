"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

interface FAQAccordionProps {
  items?: { question: string; answer: string }[]
}

export default function FAQAccordion({
  items = [
    { question: 'Can I download Spotify music offline?', answer: 'Yes. Premium plans support offline downloads on mobile and desktop apps.' },
    { question: 'Is there a student discount?', answer: 'Yes. Eligible students can subscribe to Spotify Premium Student at a reduced monthly price.' },
    { question: 'Can I cancel anytime?', answer: 'Absolutely. You can cancel your plan at any time from your account settings.' },
  ],
}: Partial<FAQAccordionProps>) {
  return (
    <Accordion type="single" collapsible className="w-full rounded-xl border border-white/10 bg-[#191414] px-4">
      {items.map((item, i) => (
        <AccordionItem key={item.question} value={'item-' + i} className="border-white/10">
          <AccordionTrigger className="font-['Anton'] text-left text-2xl text-white">{item.question}</AccordionTrigger>
          <AccordionContent className="font-['Bebas_Neue'] text-2xl text-white/75">{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
