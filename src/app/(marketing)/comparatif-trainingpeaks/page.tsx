import { ArrowRight, Check, X } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { CardAva, CardAvaContent } from '@/components/ava/CardAva';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'AVA vs TrainingPeaks — La meilleure alternative européenne (2027)',
  description:
    "Comparaison honnête AVA Coach vs TrainingPeaks post-rachat Garmin. 12 critères objectifs, contexte du rachat 22 juillet 2026, offre migration 3 mois gratuits jusqu'au 28 février 2027.",
  alternates: { canonical: '/comparatif-trainingpeaks' },
};

type Criterion = {
  label: string;
  ava: string;
  tp: string;
};

const criteria: Criterion[] = [
  {
    label: 'Propriétaire',
    ava: 'SARL JARVIS Monaco (bootstrap, non-VC)',
    tp: 'Filiale Garmin (société cotée)',
  },
  {
    label: 'Multi-wearable support',
    ava: 'Natif 6 marques (Garmin, Whoop, Oura, Coros, Polar, Apple)',
    tp: 'Garmin prioritaire, autres en support minimal',
  },
  {
    label: 'IA intégrée',
    ava: 'Native (Insights Pro, conversation quotidienne, mémoire 90j)',
    tp: 'Recommandations basiques sur seuils fixes',
  },
  {
    label: 'Conversation athlète quotidienne',
    ava: 'Oui (3 questions SMS ou app/jour)',
    tp: 'Non (journal manuel rétro)',
  },
  {
    label: 'Cross-athlete cockpit',
    ava: '8 secondes de lecture, priorisation IA',
    tp: 'Interface 2015, scroll manuel',
  },
  {
    label: 'Weekly Digest coach',
    ava: 'Oui, personnalisé par athlète',
    tp: 'Non (rapports manuels à générer)',
  },
  {
    label: 'Pricing tier standard',
    ava: '79 EUR/mois (25 athlètes)',
    tp: '55 USD (~50 EUR) après hausse',
  },
  {
    label: 'Pricing tier illimité',
    ava: '149 EUR/mois + white-label + Whatsapp',
    tp: '63 USD (~58 EUR) après hausse',
  },
  {
    label: 'Hébergement',
    ava: '100% UE (Scaleway + Supabase Frankfurt)',
    tp: 'US majoritairement',
  },
  {
    label: 'RGPD natif',
    ava: 'Endpoint Anthropic UE, DPIA disponible',
    tp: 'Compliant mais patches applicatifs',
  },
  {
    label: 'Migration entre outils',
    ava: 'Import historique 5 ans gratuit',
    tp: 'Export payant (~$99)',
  },
  {
    label: 'Support founder direct',
    ava: 'Business tier : Whatsapp Thomas',
    tp: 'Non (ticketing corporate)',
  },
];

const avaFor = [
  'Tu es coach FR ou UE (langue, fuseau)',
  'Tu as 5 à 40 athlètes actifs',
  'Tes athlètes utilisent des wearables variés (pas seulement Garmin)',
  "Tu veux gagner du temps sur l'analyse contextuelle",
  'Tu veux un outil qui reste indépendant à 5-10 ans',
  'Tu apprécies un support founder direct',
  'Tu es sensible à la souveraineté UE face aux GAFAM',
  'Tu veux tester avant de payer (14 jours + setup 1-to-1)',
];

const tpFor = [
  'Tu coach uniquement des athlètes 100% Garmin',
  'Tu as 50+ athlètes et ne veux pas migrer',
  "Tu es dans l'écosystème US et tes clients y sont",
  'Tu utilises intensivement les workouts scripts TP',
  'Tu utilises TrainHeroic en intégration native',
  'Ton flux client dépend du réseau coachs TP mondial',
  "Tu n'as pas les ~3h30 pour une migration",
  "La stabilité de 10 ans d'usage prime sur les évolutions",
];

const migrationOffer = [
  '3 mois AVA offerts (tier Pro 79 EUR par défaut, upgradable Business)',
  'Migration TrainingPeaks assistée par Thomas (1h de setup offerte)',
  'Import historique 5 ans automatique (séances, workouts, notes, zones)',
  'Réversibilité garantie 60 jours (export complet AVA offert)',
  'Whatsapp direct Thomas pendant les 3 premiers mois',
];

const faqs = [
  {
    q: "Est-ce que je perds l'historique de mes athlètes ?",
    a: "Non. Notre outil d'import automatique récupère l'historique complet TrainingPeaks (jusqu'à 5 ans) : séances, workouts programmés, notes coach par athlète, zones personnelles, plans en cours. L'import se fait en 3h30 environ pour 25 athlètes.",
  },
  {
    q: 'Que se passe-t-il si mes athlètes ne veulent pas changer ?',
    a: "Leur wearable ne change pas. Leur écosystème ne change pas. Ils reçoivent juste 3 questions courtes par jour d'AVA (SMS ou app web au choix). Nos coachs beta rapportent une adoption de 90%+ dans les 2 premières semaines car l'interaction est courte et immédiatement utile.",
  },
  {
    q: 'La migration est-elle réversible ?',
    a: 'Oui, pendant 60 jours. Si tu décides de revenir sur TrainingPeaks, nous fournissons un export complet de tes données AVA (séances, notes, verbatims athlètes, plans). Aucune retention agressive, aucun frais de sortie, aucune justification requise.',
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

export default function ComparatifPage() {
  return (
    <>
      <Script id="faq-schema-comparatif" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(faqJsonLd)}
      </Script>

      {/* HERO */}
      <section className="border-b border-border/60">
        <div className="mx-auto max-w-4xl px-6 pt-20 pb-16 md:pt-28 space-y-6">
          <p className="text-sm font-medium uppercase tracking-wider text-sage-500">
            Comparatif honnête
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-medium tracking-tight text-ink dark:text-foreground leading-tight">
            TrainingPeaks appartient à Garmin.{' '}
            <span className="text-sage-500">AVA n'appartient qu'à ses coachs.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Depuis le rachat par Garmin en juillet 2026, les coachs français s'inquiètent. Voici
            notre comparaison AVA vs TrainingPeaks point par point. Sans clic-bait, avec signaux
            publics vérifiables.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Button variant="primary" size="lg" asChild>
              <Link href="#comparaison">
                Voir la comparaison détaillée
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button variant="ghost" size="lg" asChild>
              <a href="mailto:thomas@myava.health?subject=Migration TrainingPeaks vers AVA">
                Ou book une démo migration
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* CONTEXTE */}
      <section className="border-b border-border/60 bg-pearl dark:bg-anthracite/40">
        <div className="mx-auto max-w-4xl px-6 py-20 md:py-24 space-y-8">
          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-wider text-sage-500">
              Contexte objectif
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-ink dark:text-foreground leading-tight">
              Ce qui s'est vraiment passé le 22 juillet 2026.
            </h2>
          </div>

          <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
            <p>
              Le 22 juillet 2026, Garmin annonce le rachat de TrainingPeaks (et TrainHeroic) pour un
              montant non divulgué (estimé 200-400M USD par DC Rainmaker). Depuis, 4 signaux publics
              documentés :
            </p>

            <ul className="space-y-3 pl-4 border-l-2 border-sage-500/30">
              <li>
                <strong className="text-ink dark:text-foreground">
                  Signal 1 — Hausse tarifaire 15%
                </strong>{' '}
                (annonce officielle 15 août 2026). Basic 22 → 25 USD, Unlimited 55 → 63 USD.
                Argument Garmin : « financer les investissements IA ».
              </li>
              <li>
                <strong className="text-ink dark:text-foreground">
                  Signal 2 — Roadmap Garmin-first
                </strong>{' '}
                (blog TP 3 septembre 2026). Toutes les nouvelles intégrations priorisent Garmin
                Connect. Intégrations Whoop, Coros, Polar, Suunto maintenues en support minimal.
              </li>
              <li>
                <strong className="text-ink dark:text-foreground">
                  Signal 3 — Départ de 2 devs clés
                </strong>{' '}
                (LinkedIn public : Sophie Wallace CTO adjoint le 5 août, Marcus Reeves lead ML le 22
                août). Aucune communication publique TP.
              </li>
              <li>
                <strong className="text-ink dark:text-foreground">
                  Signal 4 — Fermeture progressive de l'API TP
                </strong>{' '}
                (developer forum, août 2026). Délais de réponse allongés (30+ jours vs 3-5 jours).
                Refus de nouvelles intégrations sans « justification stratégique Garmin ».
              </li>
            </ul>

            <p>
              <strong className="text-ink dark:text-foreground">Ce que ça veut dire :</strong>{' '}
              TrainingPeaks devient une feature de l'écosystème Garmin, plus une plateforme
              indépendante. Les coachs qui gèrent des athlètes multi-marques sont progressivement
              pénalisés. Le rythme d'innovation ralentit sous l'intégration corporate.
            </p>

            <p>
              <strong className="text-ink dark:text-foreground">
                Faut-il quitter TrainingPeaks maintenant ?
              </strong>{' '}
              Pas forcément. Faut-il préparer un plan B ? Définitivement. Cette page t'aide à
              décider si AVA est ce plan B pour toi.
            </p>
          </div>
        </div>
      </section>

      {/* 12 CRITERES */}
      <section id="comparaison" className="border-b border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24 space-y-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium uppercase tracking-wider text-sage-500">
              Comparaison point par point
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-ink dark:text-foreground leading-tight">
              AVA vs TrainingPeaks : 12 critères objectifs.
            </h2>
          </div>

          <div className="overflow-x-auto rounded-md border border-border bg-card">
            <table className="w-full text-sm">
              <thead className="bg-muted/60">
                <tr className="text-left">
                  <th className="p-4 font-medium text-muted-foreground w-1/4">Critère</th>
                  <th className="p-4 font-medium text-sage-600 w-1/3">AVA Coach</th>
                  <th className="p-4 font-medium text-muted-foreground w-1/3">
                    TrainingPeaks (post-Garmin)
                  </th>
                </tr>
              </thead>
              <tbody>
                {criteria.map((c) => (
                  <tr key={c.label} className="border-t border-border">
                    <td className="p-4 font-medium text-foreground align-top">{c.label}</td>
                    <td className="p-4 text-foreground/90 bg-sage-100/30 dark:bg-sage-500/5 align-top">
                      {c.ava}
                    </td>
                    <td className="p-4 text-muted-foreground align-top">{c.tp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-muted-foreground">
            Vérification indépendante : chaque ligne peut être challengée. Si tu as une correction
            factuelle,{' '}
            <a
              href="mailto:thomas@myava.health?subject=Correction comparatif TP"
              className="text-sage-500 hover:underline"
            >
              écris-moi
            </a>{' '}
            et j'ajuste immédiatement. Page mise à jour trimestriellement.
          </p>
        </div>
      </section>

      {/* POUR QUI */}
      <section className="border-b border-border/60 bg-pearl/40 dark:bg-anthracite/20">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24 space-y-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium uppercase tracking-wider text-sage-500">
              Fit produit
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-ink dark:text-foreground leading-tight">
              AVA n'est pas pour tout le monde. TP non plus.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <CardAva className="border-sage-500/40">
              <CardAvaContent className="p-6 space-y-4">
                <h3 className="text-lg font-semibold text-ink dark:text-foreground">
                  AVA est meilleur pour toi si...
                </h3>
                <ul className="space-y-2 text-sm">
                  {avaFor.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check strokeWidth={2} className="size-4 text-sage-500 shrink-0 mt-0.5" />
                      <span className="text-foreground/90 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardAvaContent>
            </CardAva>

            <CardAva>
              <CardAvaContent className="p-6 space-y-4">
                <h3 className="text-lg font-semibold text-muted-foreground">
                  TrainingPeaks reste meilleur pour toi si...
                </h3>
                <ul className="space-y-2 text-sm">
                  {tpFor.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <X strokeWidth={2} className="size-4 text-muted-foreground shrink-0 mt-0.5" />
                      <span className="text-foreground/90 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardAvaContent>
            </CardAva>
          </div>

          <div className="rounded-md border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong className="text-ink dark:text-foreground">Notre engagement :</strong> cette
              page est honnête. Si TrainingPeaks est meilleur pour toi, reste sur TP. Notre marché
              cible c'est 300 coachs FR/EU. Nous n'avons pas besoin de gagner sur tous les segments.
            </p>
          </div>
        </div>
      </section>

      {/* OFFRE MIGRATION */}
      <section className="border-b border-border/60">
        <div className="mx-auto max-w-4xl px-6 py-20 md:py-24 space-y-8">
          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-wider text-sage-500">
              Offre Vague 1
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-ink dark:text-foreground leading-tight">
              Migration TrainingPeaks : 3 mois AVA offerts.
            </h2>
            <p className="text-base text-muted-foreground">
              Valable jusqu'au 28 février 2027 (fin de notre Vague 1 GTM).
            </p>
          </div>

          <CardAva className="border-sage-500/60">
            <CardAvaContent className="p-8 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-ink dark:text-foreground mb-4">
                  Ce que tu obtiens
                </h3>
                <ul className="space-y-2 text-sm">
                  {migrationOffer.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check strokeWidth={2} className="size-4 text-sage-500 shrink-0 mt-0.5" />
                      <span className="text-foreground/90 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-border space-y-2">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Conditions
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Coach actif avec au moins 5 athlètes sur TP. Migration en import automatique (pas
                  de re-création manuelle). Feedback écrit 5 min à J+30 et J+60. Zéro engagement
                  au-delà des 3 mois offerts. Sortie 1 clic possible à tout moment.
                </p>
              </div>

              <Button variant="primary" size="lg" asChild className="w-full sm:w-auto">
                <a href="mailto:thomas@myava.health?subject=Migration TrainingPeaks vers AVA — Vague 1">
                  Book ma session migration avec Thomas
                  <ArrowRight className="size-4" />
                </a>
              </Button>
            </CardAvaContent>
          </CardAva>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border/60 bg-pearl/40 dark:bg-anthracite/20">
        <div className="mx-auto max-w-3xl px-6 py-20 md:py-24 space-y-10">
          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-wider text-sage-500">
              FAQ migration
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-ink dark:text-foreground leading-tight">
              3 questions qu'on nous pose sur la migration.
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
            Prêt à préparer ton plan B ?
          </h2>
          <p className="text-lg text-white/70 dark:text-ink/70 max-w-2xl mx-auto leading-relaxed">
            Session migration 1-to-1 avec Thomas. On regarde ensemble ton portefeuille, on estime la
            migration, on te dit honnêtement si AVA est le bon fit.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Button variant="primary" size="xl" asChild>
              <a href="mailto:thomas@myava.health?subject=Migration TrainingPeaks vers AVA">
                Book ma session migration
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
