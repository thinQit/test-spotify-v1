"use client";
import React from "react";
import dynamic from "next/dynamic";
import { FlipWords } from "@/components/ui/text/flip-words";
import { Button } from "@/components/ui/button";

const StarsBackground = dynamic(
  () => import("@/components/ui/backgrounds/stars-background").then((mod) => mod.StarsBackground),
  {
    ssr: false,
    loading: () => <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />,
  }
);

const ShootingStars = dynamic(
  () => import("@/components/ui/backgrounds/shooting-stars").then((mod) => mod.ShootingStars),
  {
    ssr: false,
    loading: () => <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />,
  }
);

interface HeroStarfieldProps {
  title?: string;
  words?: string[];
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  starColor?: string;
  trailColor?: string;
}

export default function HeroStarfield({
  title = "Turn up the future with",
  words = ["new releases", "sold-out nights", "neon energy", "pure sound"],
  subtitle = "A bold music experience for fans, promoters, and collaborators.",
  ctaLabel = "Listen Now",
  ctaHref = "#",
  secondaryCtaLabel = "View Tour Dates",
  secondaryCtaHref = "#",
  starColor = "#a855f7",
  trailColor = "#06b6d4",
}: Partial<HeroStarfieldProps>) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <StarsBackground starDensity={0.0002} allStarsTwinkle={true} />
        <ShootingStars starColor={starColor} trailColor={trailColor} />
      </div>

      <div className="relative z-10 flex animate-fade-in-up flex-col items-center px-4 text-center">
        <h1 className="text-4xl font-bold uppercase tracking-tight text-foreground md:text-6xl lg:text-7xl">
          {title}
          <FlipWords words={words} className="text-primary" />
        </h1>

        {subtitle && <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">{subtitle}</p>}

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
          <Button size="lg" className="bg-primary text-primary-foreground transition-all duration-200 hover:scale-105" asChild>
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
          {secondaryCtaLabel && secondaryCtaHref && (
            <Button variant="outline" size="lg" className="border-primary text-foreground transition-all duration-200 hover:scale-105" asChild>
              <a href={secondaryCtaHref}>{secondaryCtaLabel}</a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
