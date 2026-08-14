import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function MarketingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <nav className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-display text-lg tracking-tight">
            <span className="size-2 rounded-full bg-sage-500" aria-hidden="true" />
            AVA Coach
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <Link href="/#fonctionnalites" className="hover:text-foreground transition-colors">
              Fonctionnalites
            </Link>
            <Link href="/tarifs" className="hover:text-foreground transition-colors">
              Tarifs
            </Link>
            <Link
              href="/comparatif-trainingpeaks"
              className="hover:text-foreground transition-colors"
            >
              vs TrainingPeaks
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Se connecter</Link>
            </Button>
            <Button variant="primary" size="sm" asChild>
              <Link href="/signup">Essai gratuit</Link>
            </Button>
          </div>
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border/60 bg-pearl dark:bg-anthracite">
        <div className="mx-auto max-w-6xl px-6 py-16 grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 font-display text-lg tracking-tight">
              <span className="size-2 rounded-full bg-sage-500" aria-hidden="true" />
              AVA Coach
            </div>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              La plateforme independante pour coachs endurance qui gardent leurs donnees quoi qu'il
              arrive. Multi-wearable. Souveraine.
            </p>
          </div>

          <div>
            <h5 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              Produit
            </h5>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#fonctionnalites" className="hover:text-sage-500 transition-colors">
                  Fonctionnalites
                </Link>
              </li>
              <li>
                <Link href="/tarifs" className="hover:text-sage-500 transition-colors">
                  Tarifs
                </Link>
              </li>
              <li>
                <Link
                  href="/comparatif-trainingpeaks"
                  className="hover:text-sage-500 transition-colors"
                >
                  vs TrainingPeaks
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              Legal
            </h5>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/legal/mentions" className="hover:text-sage-500 transition-colors">
                  Mentions legales
                </Link>
              </li>
              <li>
                <Link href="/legal/cgv" className="hover:text-sage-500 transition-colors">
                  CGV
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className="hover:text-sage-500 transition-colors">
                  Confidentialite
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-sage-500 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/60">
          <div className="mx-auto max-w-6xl px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>&copy; 2026 myava.health &middot; SARL JARVIS Monaco</p>
            <div className="flex gap-6">
              <a href="https://myava.health" className="hover:text-foreground transition-colors">
                myava.health
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
