"use client";
import React from "react";
import { Headphones, Music2, AudioWaveform, Mic2, Radio, Disc3, Smartphone, Monitor, Globe } from 'lucide-react';
import { CardContainer, CardBody, CardItem } from "@/components/ui/effects/3d-card-effect";

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface FeaturesCards3DProps {
  badge?: string;
  headline: string;
  subheadline?: string;
  features: Feature[];
}

const iconMap: Record<string, React.ElementType> = { Smartphone, Monitor, Globe, 
  Headphones,
  Music2,
  AudioWaveform,
  Mic2,
  Radio,
  Disc3,
};

export default function FeaturesCards3D({
  badge = "Why Fans Stay",
  headline = "Built for Loud Moments",
  subheadline = "Everything needed to release tracks, grow your crowd, and keep momentum between tours.",
  features = [],
}: Partial<FeaturesCards3DProps>) {
  return (
    <section className="py-20 md:py-24 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4 animate-fade-in-up">
        <div className="mx-auto max-w-2xl text-center">
          {badge && <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">{badge}</span>}
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Music2;
            return (
              <CardContainer key={index} className="inter-var">
                <CardBody className="relative w-full h-auto rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm card-hover">
                  <CardItem translateZ="50" className="mb-4 text-primary">
                    <Icon className="h-8 w-8" />
                  </CardItem>
                  <CardItem translateZ="60" className="text-xl font-bold text-foreground">
                    {feature.title}
                  </CardItem>
                  <CardItem as="p" translateZ="40" className="mt-2 text-sm text-muted-foreground">
                    {feature.description}
                  </CardItem>
                </CardBody>
              </CardContainer>
            );
          })}
        </div>
      </div>
    </section>
  );
}
