"use client";

export const dynamic = 'force-dynamic';

import HeroStarfield from "@/components/HeroStarfield";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <main className="bg-background text-foreground">
      <HeroStarfield
        title="Need help with Premium, downloads, or your account?"
        words={["Billing", "Downloads", "Playback", "Support"]}
        subtitle="Send a message and we’ll point you to the right resources. This site uses a simple client-side form (no backend)."
        ctaLabel="Download Spotify"
        ctaHref="/download"
        secondaryCtaLabel="View Plans"
        secondaryCtaHref="/pricing"
      />
      <section className="animate-fade-in-up py-20 md:py-24">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
