import type * as React from 'react';
import { cn } from '@/lib/utils';

interface CardAvaProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: 'div' | 'article' | 'section';
  interactive?: boolean;
}

export function CardAva({
  className,
  as: Component = 'div',
  interactive = false,
  ...props
}: CardAvaProps) {
  return (
    <Component
      data-slot="card-ava"
      className={cn(
        'rounded-sm border border-border bg-card text-card-foreground',
        'shadow-[0_1px_2px_0_oklch(0.145_0_0/0.04)]',
        'transition-all duration-200 ease-clinical',
        interactive &&
          'hover:border-sage-500/50 hover:shadow-[0_4px_16px_-4px_oklch(0.68_0.09_155/0.15)] cursor-pointer',
        className,
      )}
      {...props}
    />
  );
}

export function CardAvaHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col space-y-1.5 p-6 pb-3', className)} {...props} />;
}

export function CardAvaTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        'text-lg font-semibold leading-tight tracking-tight text-ink dark:text-foreground',
        className,
      )}
      {...props}
    />
  );
}

export function CardAvaDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-sm text-muted-foreground leading-relaxed', className)} {...props} />
  );
}

export function CardAvaContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6 pt-0', className)} {...props} />;
}

export function CardAvaFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex items-center gap-2 p-6 pt-0', className)} {...props} />;
}
