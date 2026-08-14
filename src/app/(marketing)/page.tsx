import { ArrowRight, Brain, Clock, MessageSquare, ShieldCheck, Watch, Zap } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import {
  CardAva,
  CardAvaContent,
  CardAvaDescription,
  CardAvaHeader,
  CardAvaTitle,
} from '@/components/ava/CardAva';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: "AVA Coach — L'outil coach endurance qui reste indépendant",
  description:
    'Plateforme coach multi-wearable indépendante pour coachs endurance FR/EU. Lecture cross-wearable, IA conversationnelle à mémoire longue, hébergement UE. Bootstrappée, jamais rachetable.',
  alternates: { canonical: '/' },
};

const features = [
  {
    icon: MessageSquare,
    title: 'Conversation IA quotidienne',
    body: "3 questions courtes matin, midi, soir à ton athlète. AVA capte ce que la montre ne voit pas : sommeil ressenti, charge mentale, contexte vécu.",
  },
  {
    icon: Zap,
    title: 'Coach Cockpit — 8 secondes',
    body: "Tes athlètes en tuiles priorisées par l'IA. Tu vois qui intervenir en priorité en 8 secondes, pas 8 minutes de scroll TrainingPeaks.",
  },
  {
    icon: Clock,
    title: 'Weekly Digest',
    body: "Chaque lundi 6h : top 3 priorités de la semaine, alertes mismatch data/ressenti, milestones. 8 à 12 heures d'analyse manuelle remplacées.",
  },
  {
    icon: Watch,
    title: 'Multi-wearable natif',
    body: 'Garmin, Whoop, Oura, Coros, Polar, Apple. Tes athlètes gardent leur montre. Tu gardes une seule interface. Zéro commission fabricant.',
  },
  {
    icon: Brain,
    title: 'Mémoire longue vraie',
    body: "Architecture custom 3 couches (pas Mem0). AVA se souvient d'un « je me sens vide » d'avril et t'alerte quand le pattern revient en octobre.",
  },
  {
    icon: ShieldCheck,
    title: 'Souveraineté UE stricte',
    body: 'Hébergement 100% UE (Scaleway + Supabase Frankfurt). Endpoint Anthropic européen. RGPD natif. Aucune revente de data. Chiffrement AES-256.',
  },
];

const faqs = [
  {
    q: 'Est-ce que AVA remplace mon jugement de coach ?',
    a: "Non. AVA t'assiste, jamais ne te remplace. Chaque insight se termine par une question ou un « tu confirmes ? ». Aucune recommandation n'est envoyée à un athlète sans ta validation préalable. Tu restes le décideur final sur chaque plan, chaque ajustement, chaque intervention.",
  },
  {
    q: 'Comment migrer depuis TrainingPeaks ?',
    a: "Notre outil de migration importe automatiquement l'historique 5 ans, workouts programmés, notes coach, zones perso. Compte environ 3h30 pour 25 athlètes. L'offre de migration Vague 1 inclut 3 mois AVA offerts pour tout coach migrant depuis TP.",
  },
  {
    q: 'Quelles marques de wearables sont supportées ?',
    a: 'AVA lit indistinctement Garmin (API officielle), Whoop (via Terra API), Oura (HealthKit + Terra), Coros (API native), Polar (Accesslink), Apple Watch (HealthKit + Terra). Suunto en cours pour Q1 2027. Zéro commission fabricant, zéro préférentiel.',
  },
  {
    q: 'Est-ce que AVA respecte le RGPD ?',
    a: "Oui, natif. Hébergement 100% UE : Scaleway (Paris/Amsterdam) et Supabase EU Pro (Frankfurt). Aucune donnée hors-UE. Chiffrement AES-256 at rest et in transit. Right to erasure en 1 clic. DPIA disponible. L'inférence IA passe par l'endpoint européen dédié Anthropic.",
  },
  {
    q: 'Combien coûte AVA ?',
    a: "3 formules : Starter 39 EUR/mois (jusqu'à 8 athlètes), Pro 79 EUR/mois (jusqu'à 25 athlètes), Business 149 EUR/mois (illimité + white-label). Prix HT. Trial 14 jours gratuit sans carte bancaire. Résiliation en 1 clic. Migration TP offerte pendant la Vague 1.",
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

export default function HomePage() {
  return (
    <>
      <Script id="faq-schema-home" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(faqJsonLd)}
      </Script>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 pt-24 pb-24 md:pt-32 md:pb-32">
          <div className="max-w-3xl space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage-100 dark:bg-sage-500/10 text-xs text-sage-600 font-medium">
              <span className="size-1.5 rounded-full bg-sage-500 animate-pulse" />
              Alternative TrainingPeaks post-rachat Garmin
            </div>

            <h1 className="font-display text-5xl md:text-7xl font-medium tracking-tight text-ink dark:text-foreground leading-[1.05]">
              Vos athlètes.
              <br />
              Vos données.
              <br />
              <span className="text-sage-500">Votre plateforme.</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              La plateforme coach indépendante multi-wearable. Garmin, Whoop, Oura, Coros, Polar,
              Apple. Vos athlètes gardent leur écosystème. Vous gardez leurs données quoi qu'il
              arrive. Bootstrappée. Jamais rachetable.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button variant="primary" size="xl" asChild>
                <Link href="/signup">
                  Essayer 14 jours gratuit
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button variant="ghost" size="xl" asChild>
                <a href="mailto:thomas@myava.health?subject=Demo AVA Coach">
                  Ou book une démo (12 min)
                </a>
              </Button>
            </div>

            <p className="text-xs text-muted-foreground pt-2">
              Sans carte bancaire &middot; Setup 1-to-1 offert &middot; Résiliation en 1 clic
            </p>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="border-t border-border/60 bg-pearl dark:bg-anthracite/40">
        <div className="mx-auto max-w-4xl px-6 py-20 md:py-28 space-y-6">
          <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-ink dark:text-foreground leading-tight">
            Ta Garmin te <span className="text-sage-500">ment</span>. TrainingPeaks te lâche. Tes
            athlètes churnent.
          </h2>

          <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
            <p>
              Le rachat de TrainingPeaks par Garmin le 22 juillet 2026 a changé la donne. Hausse
              tarifaire 15%, roadmap Garmin-first, départ de 2 devs clés, fermeture progressive de
              l'écosystème API. Les coachs qui gèrent des athlètes multi-marques sont progressivement
              pénalisés.
            </p>
            <p>
              Le problème est plus profond. Les scores wearable (Body Battery, HRV, stress) sont
              contexte-blind. Une étude Leiden 2025 sur 800 utilisateurs confirme une corrélation
              basiquement nulle entre stress affiché et stress vécu. 50% des utilisateurs Garmin
              désactivent le score de stress. 30% cessent de porter la montre.
            </p>
            <p>
              Ta valeur de coach c'est le contexte. Mais tu n'as pas 2h par jour à passer à analyser
              manuellement les data de 25 athlètes.
            </p>
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section id="fonctionnalites" className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28 space-y-14">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium uppercase tracking-wider text-sage-500">
              La solution
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-ink dark:text-foreground leading-tight">
              AVA c'est un coach adjoint qui prend en charge le contexte pour que toi tu te
              concentres sur la vraie relation.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, body }) => (
              <CardAva key={title} className="h-full">
                <CardAvaHeader>
                  <div className="size-10 rounded-md bg-sage-100 dark:bg-sage-500/10 flex items-center justify-center text-sage-600 mb-3">
                    <Icon strokeWidth={1.75} className="size-5" />
                  </div>
                  <CardAvaTitle>{title}</CardAvaTitle>
                </CardAvaHeader>
                <CardAvaContent>
                  <CardAvaDescription>{body}</CardAvaDescription>
                </CardAvaContent>
              </CardAva>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING TEASER */}
      <section className="border-t border-border/60 bg-pearl/40 dark:bg-anthracite/20">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28 space-y-14">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium uppercase tracking-wider text-sage-500">Tarifs</p>
            <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-ink dark:text-foreground leading-tight">
              3 formules simples. Zéro surprise. Résiliation en 1 clic.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <CardAva>
              <CardAvaContent className="p-8 space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Starter</p>
                  <p className="mt-2 font-display text-4xl font-medium text-ink dark:text-foreground">
                    39 <span className="text-lg text-muted-foreground">EUR/mois</span>
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">
                  Jusqu'à 8 athlètes actifs. Toutes les features core. Support email 48h. Idéal si
                  tu débutes.
                </p>
              </CardAvaContent>
            </CardAva>

            <CardAva className="border-sage-500/60 shadow-[0_8px_32px_-8px_oklch(0.68_0.09_155/0.25)]">
              <CardAvaContent className="p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-sage-600">Pro</p>
                  <span className="text-xs bg-sage-500 text-white px-2 py-0.5 rounded-full">
                    Le plus choisi
                  </span>
                </div>
                <p className="font-display text-4xl font-medium text-ink dark:text-foreground">
                  79 <span className="text-lg text-muted-foreground">EUR/mois</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  Jusqu'à 25 athlètes. Cockpit avancé, Digest personnalisé, mémoire 90j. Idéal pour
                  coach établi.
                </p>
              </CardAvaContent>
            </CardAva>

            <CardAva>
              <CardAvaContent className="p-8 space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Business</p>
                  <p className="mt-2 font-display text-4xl font-medium text-ink dark:text-foreground">
                    149 <span className="text-lg text-muted-foreground">EUR/mois</span>
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">
                  Athlètes illimités. White-label. API. Support 12h + Whatsapp direct. Idéal
                  team/club.
                </p>
              </CardAvaContent>
            </CardAva>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button variant="primary" size="lg" asChild>
              <Link href="/tarifs">
                Voir le détail des formules
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <p className="text-xs text-muted-foreground">
              Prix HT &middot; Annuel -17% &middot; Trial 14 jours sans CB
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-3xl px-6 py-20 md:py-28 space-y-10">
          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-wider text-sage-500">
              Questions fréquentes
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-ink dark:text-foreground leading-tight">
              Les 5 questions que les coachs nous posent le plus.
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

      {/* CTA FINAL */}
      <section className="border-t border-border/60 bg-anthracite text-white dark:bg-pearl dark:text-ink">
        <div className="mx-auto max-w-4xl px-6 py-20 md:py-28 text-center space-y-8">
          <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight leading-tight">
            Prêt à coacher autrement ?
          </h2>
          <p className="text-lg text-white/70 dark:text-ink/70 max-w-2xl mx-auto leading-relaxed">
            Bootstrappés comme toi, sceptiques comme toi, exigeants comme toi. Zéro pitch, zéro
            commercial — juste ta situation et si AVA colle.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Button variant="primary" size="xl" asChild>
              <a href="mailto:thomas@myava.health?subject=Demo AVA Coach">
                Book ta démo 12 min avec Thomas
                <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="xl"
              asChild
              className="border-white/30 text-white hover:bg-white/10 dark:border-ink/30 dark:text-ink dark:hover:bg-ink/10"
            >
              <Link href="/signup">Ou lance ton trial 14 jours</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
