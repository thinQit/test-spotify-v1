export const dynamic = 'force-dynamic';

import HeroStarfield from "@/components/HeroStarfield";

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      <HeroStarfield
        title="A soundtrack for every moment."
        words={["Discovery", "Creators", "Connection"]}
        subtitle="Spotify connects listeners and artists through discovery, playlists, and personalized recommendations."
        ctaLabel="Explore Playlists"
        ctaHref="/playlists"
        secondaryCtaLabel="Premium Plans"
        secondaryCtaHref="/pricing"
      />
    </main>
  );
}
