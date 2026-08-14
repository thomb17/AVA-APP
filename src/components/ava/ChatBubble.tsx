import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

interface ChatBubbleProps {
  role: 'ai' | 'user' | 'coach';
  content: string;
  timestamp?: Date;
  avatarSrc?: string;
  avatarFallback?: string;
  className?: string;
}

export function ChatBubble({
  role,
  content,
  timestamp,
  avatarSrc,
  avatarFallback,
  className,
}: ChatBubbleProps) {
  const isUser = role === 'user';
  const isAI = role === 'ai';
  const isCoach = role === 'coach';

  return (
    <div
      data-slot="chat-bubble"
      data-role={role}
      className={cn('flex gap-3 items-start w-full', isUser && 'flex-row-reverse', className)}
    >
      <Avatar className="size-8 shrink-0 border border-border">
        {avatarSrc && <AvatarImage src={avatarSrc} alt={role} />}
        <AvatarFallback
          className={cn(
            'text-xs font-medium',
            isAI && 'bg-sage-500 text-white',
            isUser && 'bg-anthracite text-white dark:bg-foreground dark:text-background',
            isCoach && 'bg-pearl text-ink',
          )}
        >
          {avatarFallback ?? (isAI ? 'AVA' : isCoach ? 'C' : '?')}
        </AvatarFallback>
      </Avatar>

      <div className={cn('flex flex-col gap-1 max-w-[80%]', isUser && 'items-end')}>
        <div
          className={cn(
            'px-4 py-2.5 rounded-lg text-sm leading-relaxed whitespace-pre-wrap',
            'transition-colors duration-200',
            isAI && 'bg-sage-100 text-ink rounded-tl-none dark:bg-sage-500/10 dark:text-foreground',
            isUser &&
              'bg-anthracite text-white rounded-tr-none dark:bg-foreground dark:text-background',
            isCoach &&
              'bg-pearl text-ink border border-border rounded-tl-none dark:bg-muted dark:text-foreground',
          )}
        >
          {content || <span className="opacity-40">…</span>}
        </div>
        {timestamp && (
          <time
            dateTime={timestamp.toISOString()}
            className={cn(
              'text-[10px] text-muted-foreground px-1 tabular-nums',
              isUser && 'text-right',
            )}
          >
            {format(timestamp, 'HH:mm', { locale: fr })}
          </time>
        )}
      </div>
    </div>
  );
}
