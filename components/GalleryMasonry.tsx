'use client';

import { useState } from 'react';
import Image from 'next/image';

interface GalleryImage {
  url: string;
  alt: string;
  caption?: string;
}

interface GalleryMasonryProps {
  headline: string;
  subheadline?: string;
  images: GalleryImage[];
}

export default function GalleryMasonry({
  headline = 'Visual Highlights',
  subheadline = 'Album art, stage moments, and behind-the-scenes captures from the latest era.',
  images = [],
}: Partial<GalleryMasonryProps>) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  return (
    <section className="py-20 md:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4 animate-fade-in-up">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>

        <div className="mt-12 columns-2 md:columns-3 gap-4 [column-fill:_balance]">
          {images.map((img, i) => (
            <button
              key={i}
              type="button"
              className="mb-4 w-full overflow-hidden rounded-xl border border-border bg-card text-left card-hover"
              onClick={() => setSelectedImage(img)}
            >
              <Image
                src={img.url}
                alt={img.alt}
                width={900}
                height={900}
                unoptimized
                className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              {img.caption && <p className="p-3 text-sm text-foreground">{img.caption}</p>}
            </button>
          ))}
        </div>

        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4" onClick={() => setSelectedImage(null)}>
            <div className="max-w-5xl overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              <Image
                src={selectedImage.url}
                alt={selectedImage.alt}
                width={1600}
                height={1000}
                unoptimized
                className="max-h-[85vh] w-auto object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
