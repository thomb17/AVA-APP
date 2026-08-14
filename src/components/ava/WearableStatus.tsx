import { Loader2, WifiHigh, WifiOff } from 'lucide-react';
import { cn } from '@/lib/utils';

type Status = 'connected' | 'disconnected' | 'syncing';

interface WearableStatusProps {
  status: Status;
  device?: string;
  className?: string;
}

const config: Record<Status, { label: string; icon: typeof WifiHigh; styles: string }> = {
  connected: {
    label: 'Connecte',
    icon: WifiHigh,
    styles: 'bg-sage-100 text-sage-600 dark:bg-sage-500/10 dark:text-sage-500',
  },
  disconnected: {
    label: 'Deconnecte',
    icon: WifiOff,
    styles: 'bg-muted text-muted-foreground border border-border',
  },
  syncing: {
    label: 'Sync en cours',
    icon: Loader2,
    styles: 'bg-sage-100 text-sage-600 dark:bg-sage-500/10 dark:text-sage-500',
  },
};

export function WearableStatus({ status, device, className }: WearableStatusProps) {
  const { label, icon: Icon, styles } = config[status];
  return (
    <span
      data-slot="wearable-status"
      data-status={status}
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium',
        styles,
        className,
      )}
    >
      <Icon strokeWidth={1.75} className={cn('size-3', status === 'syncing' && 'animate-spin')} />
      {device ? `${device} · ${label}` : label}
    </span>
  );
}
