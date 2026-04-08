export const dynamic = 'force-dynamic';

import HeroStarfield from "@/components/HeroStarfield";
import PricingTable from "@/components/PricingTable";

export default function PricingPage() {
  return (
    <main className="bg-background text-foreground">
      <HeroStarfield
        title="Premium that keeps the music moving."
        words={["Individual", "Duo", "Family", "Student"]}
        subtitle="Pick a plan that fits your listening—solo, duo, family, or students."
        ctaLabel="Download Spotify"
        ctaHref="/download"
        secondaryCtaLabel="Contact"
        secondaryCtaHref="/contact"
      />
      <section className="animate-fade-in-up py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <PricingTable
            headline="Choose your Premium plan"
            subheadline="All plans include ad-free music, offline downloads, and on-demand playback."
            tiers={[
              {
                name: "Individual",
                price: "$11.99",
                period: "/month",
                description: "One account. Unlimited music anywhere.",
                features: [
                  "Ad-free music listening",
                  "Download songs for offline listening",
                  "Play in any order",
                  "High audio quality",
                ],
                ctaLabel: "Get Premium",
                ctaHref: "/contact",
                highlighted: true,
              },
              {
                name: "Duo",
                price: "$16.99",
                period: "/month",
                description: "Two Premium accounts for couples under one roof.",
                features: [
                  "2 Premium accounts",
                  "Duo Mix: a playlist for two",
                  "Ad-free + offline downloads",
                  "High audio quality",
                ],
                ctaLabel: "Choose Duo",
                ctaHref: "/contact",
              },
              {
                name: "Family",
                price: "$19.99",
                period: "/month",
                description: "Up to 6 accounts for family members living together.",
                features: [
                  "Up to 6 Premium accounts",
                  "Family Mix playlist",
                  "Explicit content filter",
                  "Ad-free + offline downloads",
                ],
                ctaLabel: "Choose Family",
                ctaHref: "/contact",
              },
              {
                name: "Student",
                price: "$5.99",
                period: "/month",
                description: "Discounted plan for eligible students.",
                features: [
                  "All Individual features",
                  "Student verification required",
                  "Cancel anytime",
                  "Offline downloads",
                ],
                ctaLabel: "Choose Student",
                ctaHref: "/contact",
              },
            ]}
          />
        </div>
      </section>
    </main>
  );
}
