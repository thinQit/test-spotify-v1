import type { Metadata } from "next";
import { Anton, Bebas_Neue } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas-neue",
});

export const metadata: Metadata = {
  title: "Spotify Music — Stream, Discover, Download (Premium)",
  description:
    "A dark, energetic Spotify-inspired music website with featured playlists, artist showcase, Premium plans, and a dedicated download page for offline listening.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const navItems = [
    { label: "Home", href: "/" },
    { label: "Playlists", href: "/playlists" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Download", href: "/download" },
  ];

  const footerColumns = [
    {
      title: "Product",
      links: [
        { label: "Featured Playlists", href: "/playlists" },
        { label: "Premium", href: "/pricing" },
        { label: "Download", href: "/download" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/contact" },
        { label: "Terms", href: "/contact" },
      ],
    },
  ];

  return (
    <html lang="en" className={`${anton.variable} ${bebasNeue.variable}`}>
      <body className="bg-background text-foreground">
        <Navbar
          logo="Spotify Music"
          logoUrl="https://storage.googleapis.com/pr-newsroom-wp/1/2023/05/Spotify_Primary_Logo_RGB_Green.png"
          navItems={navItems}
          ctaLabel="Get Premium"
          ctaHref="/pricing"
        />
        {children}
        <Footer
          brand="Spotify Music"
          logoUrl="https://storage.googleapis.com/pr-newsroom-wp/1/2023/05/Spotify_Primary_Logo_RGB_Green.png"
          description="All your music. One tap away."
          columns={footerColumns}
          copyright="© 2026 Spotify Music (demo blueprint)."
        />
      </body>
    </html>
  );
}
