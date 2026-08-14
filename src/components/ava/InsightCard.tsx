import { ArrowRight, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CardAva, CardAvaContent } from './CardAva';

type Severity = 'info' | 'warning' | 'success';

interface InsightCardProps {
  icon: LucideIcon;
  title: string;
  copy: string;
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  severity?: Severity;
  className?: string;
}

const severityStyles: Record<Severity, string> = {
  info: 'bg-sage-100 text-sage-600 dark:bg-sage-500/10',
  warning: 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
  success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
};

export function InsightCard({
  icon: Icon,
  title,
  copy,
  ctaLabel,
  ctaHref,
  onCtaClick,
  severity = 'info',
  className,
}: InsightCardProps) {
  return (
    <CardAva interactive className={cn('group', className)}>
      <CardAvaContent className="p-5 flex gap-4">
        <div
          className={cn(
            'shrink-0 size-10 rounded-md flex items-center justify-center transition-transform duration-200 ease-clinical group-hover:scale-105',
            severityStyles[severity],
          )}
        >
          <Icon strokeWidth={1.75} className="size-5" />
        </div>

        <div className="flex-1 min-w-0 space-y-1">
          <h4 className="text-sm font-semibold text-ink dark:text-foreground leading-tight">
            {title}
          </h4>
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{copy}</p>

          {ctaLabel &&
            (ctaHref ? (
              <Button variant="link" size="sm" asChild className="mt-2 h-auto text-xs group/cta">
                <a href={ctaHref}>
                  {ctaLabel}
                  <ArrowRight className="size-3 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
              </Button>
            ) : (
              <Button
                variant="link"
                size="sm"
                onClick={onCtaClick}
                className="mt-2 h-auto text-xs group/cta"
              >
                {ctaLabel}
                <ArrowRight className="size-3 transition-transform group-hover/cta:translate-x-0.5" />
              </Button>
            ))}
        </div>
      </CardAvaContent>
    </CardAva>
  );
}
