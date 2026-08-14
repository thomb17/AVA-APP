import { ArrowRight, Check, X } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { CardAva, CardAvaContent } from '@/components/ava/CardAva';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Tarifs AVA Coach — 3 formules simples, résiliation en 1 clic',
  description:
    'Starter 39€/mois, Pro 79€/mois, Business 149€/mois. Trial 14 jours sans carte bancaire. Résiliation en 1 clic. Hébergement UE. Bootstrappé, jamais rachetable.',
  alternates: { canonical: '/tarifs' },
};

type Tier = {
  name: string;
  price: string;
  athletes: string;
  tagline: string;
  features: string[];
  highlight?: boolean;
  cta: string;
  ctaHref: string;
};

const tiers: Tier[] = [
  {
    name: 'Starter',
    price: '39',
    athletes: "Jusqu'à 8 athlètes",
    tagline: 'Idéal si tu débutes ton portefeuille.',
    features: [
      'Lecture cross-wearable (6 marques)',
      'Conversation IA quotidienne (3 questions/jour)',
      'Weekly Digest standard',
      'Coach Cockpit standard',
      'Alertes mismatch data/ressenti',
      'Mémoire longue 30 jours',
      'Migration TP manuelle',
      'Support email 48h',
      'Session setup 15 min offerte',
    ],
    cta: 'Souscrire Starter',
    ctaHref: '/signup?plan=starter',
  },
  {
    name: 'Pro',
    price: '79',
    athletes: "Jusqu'à 25 athlètes",
    tagline: 'Le plus choisi. Coach établi.',
    features: [
      'Tout Starter, plus :',
      'Conversation IA personnalisée par athlète',
      'Weekly Digest personnalisé',
      'Coach Cockpit avancé (priorisation IA)',
      'Mémoire longue 90 jours',
      'Migration TP semi-automatique',
      'API acces (read-only)',
      'Support prioritaire 24h',
      'Session setup 30 min offerte',
    ],
    highlight: true,
    cta: 'Souscrire Pro',
    ctaHref: '/signup?plan=pro',
  },
  {
    name: 'Business',
    price: '149',
    athletes: 'Athlètes illimités',
    tagline: 'Team, club, coach multi-sites.',
    features: [
      'Tout Pro, plus :',
      'White-label (logo + couleurs + CNAME)',
      'API acces (read + write)',
      "Multi-coach (jusqu'à 5)",
      'Alertes patterns avancés',
      'Migration TP assistée par Thomas',
      'Support prioritaire 12h',
      'Whatsapp direct Thomas',
      'Session setup 60 min offerte',
    ],
    cta: 'Souscrire Business',
    ctaHref: '/signup?plan=business',
  },
];

type Competitor = {
  name: string;
  price: string;
  athletes: string;
  ai: string;
  multiWearable: string;
  hosting: string;
  ownership: string;
  isAva?: boolean;
};

const competitors: Competitor[] = [
  {
    name: 'AVA Pro',
    price: '79 EUR',
    athletes: '25',
    ai: 'Oui native',
    multiWearable: '6 marques',
    hosting: 'UE 100%',
    ownership: 'Bootstrap',
    isAva: true,
  },
  {
    name: 'TrainingPeaks Basic',
    price: '~20 EUR',
    athletes: '3',
    ai: 'Non',
    multiWearable: 'Garmin priorité',
    hosting: 'US',
    ownership: 'Garmin',
  },
  {
    name: 'TrainingPeaks Unlimited',
    price: '~50 EUR',
    athletes: 'Illimité',
    ai: 'Non',
    multiWearable: 'Garmin priorité',
    hosting: 'US',
    ownership: 'Garmin',
  },
  {
    name: 'Final Surge',
    price: '~17 EUR',
    athletes: '25',
    ai: 'Non',
    multiWearable: 'Limité',
    hosting: 'US',
    ownership: 'VC',
  },
];

const noBs = [
  {
    title: "Pas d'upsell caché",
    body: 'Chaque tier inclut ce qui est écrit. Zéro addon surprise. Zéro « credits » à acheter séparément. Zéro limite artificielle sur les features core.',
  },
  {
    title: "Pas d'engagement minimum",
    body: 'Résiliation en 1 clic depuis ton compte. Aucune justification requise. Aucun préavis. Aucun frais de sortie. Aucune rétention agressive.',
  },
  {
    title: 'Pas de commissions fabricants',
    body: "Nous n'acceptons aucune commission de Garmin, Whoop, Oura, Coros, Polar ou Apple. C'est ce qui garantit notre neutralité multi-wearable.",
  },
  {
    title: 'Pas de revente de data',
    body: 'Ton data et celle de tes athlètes ne sont jamais vendues, cédées, partagées, agrégées pour tiers. Même anonymisées. Même « pour la recherche ». Non.',
  },
  {
    title: 'Pas de dark patterns',
    body: 'Signup en 3 clics. Résiliation en 1 clic. Prix affichés HT clairement. Aucun trial qui devient auto-payant sans notif. Aucun bouton caché.',
  },
];

const faqs = [
  {
    q: 'Pourquoi 79 EUR pour Pro et pas 49 EUR ?',
    a: "Notre marge brute est de 88% sur le tier Pro. On aurait pu descendre à 49 EUR en coupant sur le support, l'hébergement UE, la R&D ou la mémoire longue. On a choisi de ne pas le faire. Notre benchmark n'est pas Fitbit Premium à 9,99 EUR — c'est TrainingPeaks Coach Unlimited à 50 EUR + un coût d'analyse manuelle de 6h/semaine (soit ~600 EUR/mois de temps coach). 79 EUR pour gagner 6h/semaine = ROI ×8. C'est ce prix qui nous permet de rester bootstrappés.",
  },
  {
    q: 'Puis-je changer de tier à tout moment ?',
    a: 'Oui. Upgrade instantané, downgrade au prochain cycle de facturation. Aucun frais de changement. Si tu es en Starter et passes de 8 à 15 athlètes, tu upgrade en Pro en 1 clic avec prorata calculé automatiquement. Si tu es en Business et perds la moitié de tes athlètes, tu peux downgrader en Pro pour le prochain cycle.',
  },
  {
    q: "Que se passe-t-il si je dépasse le quota d'athlètes actifs ?",
    a: 'Notification automatique dans ton compte 7 jours avant dépassement. Options : upgrader le tier (upgrade instantané, prorata), archiver un athlète inactif, ou continuer en dépassement (surcharge 15 EUR par athlète additionnel/mois, plafonnée à la différence de tier). Zéro cut-off brutal. Zéro déconnexion athlète.',
  },
  {
    q: 'Puis-je facturer AVA à mes athlètes ?',
    a: "Le tier Business inclut le white-label optionnel qui te permet de rebrander AVA à ta marque. Tes athlètes voient TON logo, tes couleurs, ton URL (CNAME custom). Ils ne voient pas « AVA Coach ». Tu peux marker jusqu'à 100% de nos tarifs (recommandé : 20-40 EUR/athlète/mois inclus dans ton package coaching).",
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

export default function TarifsPage() {
  return (
    <>
      <Script id="faq-schema-tarifs" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(faqJsonLd)}
      </Script>

      {/* HERO */}
      <section className="border-b border-border/60">
        <div className="mx-auto max-w-4xl px-6 pt-20 pb-16 md:pt-28 text-center space-y-6">
          <p className="text-sm font-medium uppercase tracking-wider text-sage-500">Tarifs</p>
          <h1 className="font-display text-4xl md:text-6xl font-medium tracking-tight text-ink dark:text-foreground leading-tight">
            3 formules. Zéro surprise. Résiliation en 1 clic.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Chaque formule inclut lecture cross-wearable, conversation IA quotidienne, Weekly
            Digest, mémoire longue. La différence : nombre d'athlètes, niveau de support, features
            avancées.
          </p>
        </div>
      </section>

      {/* 3 TIERS */}
      <section className="border-b border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20 space-y-8">
          <div className="grid gap-6 md:grid-cols-3">
            {tiers.map((tier) => (
              <CardAva
                key={tier.name}
                className={
                  tier.highlight
                    ? 'border-sage-500/60 shadow-[0_8px_32px_-8px_oklch(0.68_0.09_155/0.25)]'
                    : ''
                }
              >
                <CardAvaContent className="p-8 space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p
                        className={`text-sm font-medium ${
                          tier.highlight ? 'text-sage-600' : 'text-muted-foreground'
                        }`}
                      >
                        {tier.name}
                      </p>
                      {tier.highlight && (
                        <span className="text-xs bg-sage-500 text-white px-2 py-0.5 rounded-full">
                          Le plus choisi
                        </span>
                      )}
                    </div>
                    <p className="font-display text-4xl font-medium text-ink dark:text-foreground">
                      {tier.price} <span className="text-lg text-muted-foreground">EUR/mois</span>
                    </p>
                    <p className="text-sm text-muted-foreground">{tier.athletes}</p>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">{tier.tagline}</p>

                  <ul className="space-y-2 text-sm">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check strokeWidth={2} className="size-4 text-sage-500 shrink-0 mt-0.5" />
                        <span className="text-foreground/90">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={tier.highlight ? 'primary' : 'secondary'}
                    size="lg"
                    className="w-full"
                    asChild
                  >
                    <Link href={tier.ctaHref}>
                      {tier.cta}
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </CardAvaContent>
              </CardAva>
            ))}
          </div>

          <p className="text-center text-xs text-muted-foreground pt-4">
            Prix HT &middot; Facturation mensuelle ou annuelle (-17% sur annuel) &middot;
            Résiliation en 1 clic
          </p>
        </div>
      </section>

      {/* COMPARAISON CONCURRENTS */}
      <section className="border-b border-border/60 bg-pearl/40 dark:bg-anthracite/20">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24 space-y-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium uppercase tracking-wider text-sage-500">
              Comparaison
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-ink dark:text-foreground leading-tight">
              Compare avec ce que tu paies aujourd'hui.
            </h2>
          </div>

          <div className="overflow-x-auto rounded-md border border-border bg-card">
            <table className="w-full text-sm">
              <thead className="bg-muted/60">
                <tr className="text-left">
                  <th className="p-4 font-medium text-muted-foreground">Outil</th>
                  <th className="p-4 font-medium text-muted-foreground">Prix/mois</th>
                  <th className="p-4 font-medium text-muted-foreground">Athlètes</th>
                  <th className="p-4 font-medium text-muted-foreground">IA</th>
                  <th className="p-4 font-medium text-muted-foreground">Multi-wearable</th>
                  <th className="p-4 font-medium text-muted-foreground">Hébergement</th>
                  <th className="p-4 font-medium text-muted-foreground">Structure</th>
                </tr>
              </thead>
              <tbody>
                {competitors.map((c) => (
                  <tr
                    key={c.name}
                    className={`border-t border-border ${
                      c.isAva ? 'bg-sage-100/40 dark:bg-sage-500/5 font-medium' : ''
                    }`}
                  >
                    <td className="p-4 text-foreground">{c.name}</td>
                    <td className="p-4 text-foreground/90">{c.price}</td>
                    <td className="p-4 text-foreground/90">{c.athletes}</td>
                    <td className="p-4 text-foreground/90">{c.ai}</td>
                    <td className="p-4 text-foreground/90">{c.multiWearable}</td>
                    <td className="p-4 text-foreground/90">{c.hosting}</td>
                    <td className="p-4 text-foreground/90">{c.ownership}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CE QU'ON NE VEND PAS */}
      <section className="border-b border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24 space-y-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium uppercase tracking-wider text-sage-500">
              Anti dark-patterns
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-ink dark:text-foreground leading-tight">
              Ce qu'on ne te vendra jamais.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {noBs.map((item) => (
              <CardAva key={item.title}>
                <CardAvaContent className="p-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <X strokeWidth={2} className="size-4 text-destructive shrink-0" />
                    <h3 className="text-sm font-semibold text-ink dark:text-foreground">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.body}</p>
                </CardAvaContent>
              </CardAva>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border/60 bg-pearl/40 dark:bg-anthracite/20">
        <div className="mx-auto max-w-3xl px-6 py-20 md:py-24 space-y-10">
          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-wider text-sage-500">
              FAQ pricing
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-ink dark:text-foreground leading-tight">
              4 questions qu'on nous pose sur les tarifs.
            </h2>
          </div>

          <dl className="space-y-3">
            {faqs.map(({ q, a }) => (
              <details
                key={q}
                className="group rounded-md border border-border bg-card p-5 transition-colors hover:border-sage-500/40"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-sm md:text-base font-medium text-ink dark:text-foreground">
                  {q}
                  <span
                    aria-hidden="true"
                    className="text-sage-500 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{a}</p>
              </details>
            ))}
          </dl>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-anthracite text-white dark:bg-pearl dark:text-ink">
        <div className="mx-auto max-w-4xl px-6 py-20 md:py-24 text-center space-y-8">
          <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight leading-tight">
            Session setup 1-to-1 offerte avec Thomas.
          </h2>
          <p className="text-lg text-white/70 dark:text-ink/70 max-w-2xl mx-auto leading-relaxed">
            15 min Starter, 30 min Pro, 60 min Business. Config cockpit optimal pour ton style de
            coaching, import de tes 3-5 premiers athlètes, personnalisation IA. Profite de la
            fenêtre : cette approche disparaîtra en Vague 3.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Button variant="primary" size="xl" asChild>
              <Link href="/signup">
                Souscrire + booker mon setup
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="xl"
              asChild
              className="border-white/30 text-white hover:bg-white/10 dark:border-ink/30 dark:text-ink dark:hover:bg-ink/10"
            >
              <Link href="/signup">Ou tester 14 jours gratuits</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
