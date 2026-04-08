export const dynamic = 'force-dynamic';

import HeroStarfield from "@/components/HeroStarfield";

export default function PlaylistsPage() {
  return (
    <main className="bg-background text-foreground">
      <HeroStarfield
        title="Featured playlists for every mood."
        words={["Energetic", "Chill", "Discovery", "Workout"]}
        subtitle="Handpicked mixes, genre deep-dives, and daily rotations—built to keep you moving."
        ctaLabel="Go Premium"
        ctaHref="/pricing"
        secondaryCtaLabel="Download Spotify"
        secondaryCtaHref="/download"
      />
    </main>
  );
}
