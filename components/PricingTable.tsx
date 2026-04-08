'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';

interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
}

interface PricingTableProps {
  headline: string;
  subheadline?: string;
  tiers: PricingTier[];
}

export default function PricingTable({
  headline = 'Choose Your Sound',
  subheadline = 'Flexible plans for rising artists, independent labels, and touring acts.',
  tiers = [],
}: Partial<PricingTableProps>) {
  return (
    <section className="py-20 md:py-24 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4 animate-fade-in-up">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>

        <div className="mt-14 overflow-x-auto rounded-xl border border-border bg-card/80 backdrop-blur">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-b border-border bg-background/60">
                <th className="px-6 py-4 text-sm uppercase tracking-wide text-foreground">Plan</th>
                <th className="px-6 py-4 text-sm uppercase tracking-wide text-foreground">Price</th>
                <th className="px-6 py-4 text-sm uppercase tracking-wide text-foreground">Includes</th>
                <th className="px-6 py-4 text-sm uppercase tracking-wide text-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {tiers.map((tier, i) => (
                <tr key={i} className="border-b border-border last:border-0">
                  <td className="px-6 py-6 align-top">
                    <Card className={`rounded-xl border bg-card text-card-foreground shadow-sm card-hover ${tier.highlighted ? 'border-primary ring-1 ring-primary' : 'border-border'}`}>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-xl text-foreground">{tier.name}</CardTitle>
                        <CardDescription className="text-muted-foreground">{tier.description}</CardDescription>
                      </CardHeader>
                    </Card>
                  </td>
                  <td className="px-6 py-6 align-top">
                    <p className="text-3xl font-bold text-foreground">{tier.price}</p>
                    {tier.period && <p className="text-sm text-muted-foreground">per {tier.period}</p>}
                  </td>
                  <td className="px-6 py-6 align-top">
                    <Card className="rounded-xl border bg-card text-card-foreground shadow-sm">
                      <CardContent className="pt-6">
                        <ul className="space-y-2">
                          {tier.features.map((feature, j) => (
                            <li key={j} className="text-sm text-foreground">
                              • {feature}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </td>
                  <td className="px-6 py-6 align-top">
                    <Card className="rounded-xl border bg-card text-card-foreground shadow-sm">
                      <CardFooter className="pt-6">
                        <Button className="w-full transition-all duration-200 hover:scale-105" variant={tier.highlighted ? 'default' : 'outline'} asChild>
                          <a href={tier.ctaHref}>{tier.ctaLabel}</a>
                        </Button>
                      </CardFooter>
                    </Card>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
