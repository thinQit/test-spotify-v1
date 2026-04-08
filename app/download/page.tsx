export const dynamic = 'force-dynamic';

import HeroStarfield from "@/components/HeroStarfield";
import FeaturesCards3D from "@/components/FeaturesCards3D";

export default function DownloadPage() {
  return (
    <main className="bg-background text-foreground">
      <HeroStarfield
        title="Download Spotify. Take the music offline."
        words={["iOS", "Android", "Desktop", "Web Player"]}
        subtitle="Get Spotify for mobile and desktop. Premium unlocks offline downloads and ad-free listening."
        ctaLabel="Download for iOS"
        ctaHref="https://apps.apple.com/"
        secondaryCtaLabel="Download for Android"
        secondaryCtaHref="https://play.google.com/store"
      />
      <section className="animate-fade-in-up py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <FeaturesCards3D
            badge="Platforms"
            title="Choose your platform"
            subtitle="One account across devices—start on your phone, continue on your laptop."
            features={[
              {
                icon: "Smartphone",
                title: "iOS",
                description:
                  "iOS 15+ • Listen on iPhone and iPad. Download playlists on Premium.",
              },
              {
                icon: "TabletSmartphone",
                title: "Android",
                description:
                  "Android 8+ • Stream and download on Premium. Manage storage in settings.",
              },
              {
                icon: "Monitor",
                title: "Windows / macOS",
                description:
                  "Latest versions recommended • Full listening experience with desktop controls.",
              },
              {
                icon: "Globe",
                title: "Web Player",
                description:
                  "Modern browser • Listen instantly with no install required.",
              },
            ]}
          />
        </div>
      </section>
    </main>
  );
}
