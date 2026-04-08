export const dynamic = 'force-dynamic';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import HeroStarfield from "@/components/HeroStarfield";
import SectionHeader from "@/components/SectionHeader";
import ReleasePlayer from "@/components/ReleasePlayer";
import TourDateRow from "@/components/TourDateRow";
import VideoCard from "@/components/VideoCard";
import MerchCard from "@/components/MerchCard";
import FeaturesCards3D from "@/components/FeaturesCards3D";
import NewsletterForm from "@/components/NewsletterForm";
import ScrollReveal from "@/components/ScrollReveal";

export default function HomePage() {
  return (
    <main className="bg-background text-foreground">
      <section className="animate-fade-in-up overflow-hidden">
        <HeroStarfield
          title="Press play on your next obsession."
          words={["Discover", "Stream", "Download", "Repeat"]}
          subtitle="Stream millions of tracks, discover curated playlists, and download your favorites for offline listening with Spotify Premium."
          ctaLabel="Get Spotify Premium"
          ctaHref="/pricing"
          secondaryCtaLabel="Download Spotify"
          secondaryCtaHref="/download"
        />
      </section>
    </main>
  );
}
