import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 pt-24 pb-32 md:pt-32 md:pb-40">
        <div className="max-w-3xl space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage-100 dark:bg-sage-500/10 text-xs text-sage-600 font-medium">
            <span className="size-1.5 rounded-full bg-sage-500 animate-pulse" />
            Alternative TrainingPeaks post-rachat Garmin
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-medium tracking-tight text-ink dark:text-foreground leading-[1.05]">
            Vos athletes.
            <br />
            Vos donnees.
            <br />
            <span className="text-sage-500">Votre plateforme.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            La plateforme coach independante multi-wearable. Garmin, Strava, .fit. Vos athletes
            gardent leur ecosysteme. Vous gardez leurs donnees quoi qu'il arrive.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button variant="primary" size="xl" asChild>
              <Link href="/signup">
                Essayer 14 jours gratuit
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button variant="ghost" size="xl" asChild>
              <Link href="/demo">Voir une demo (3 min)</Link>
            </Button>
          </div>

          <p className="text-xs text-muted-foreground pt-2">
            Sans carte bancaire &middot; Import TrainingPeaks 1-clic &middot; Resiliation en 1 clic
          </p>
        </div>
      </div>
    </section>
  );
}
