import { BookHeart } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <BookHeart className="h-6 w-6 text-primary" />
      <span className="text-lg font-bold tracking-tight font-headline">
        Recipe Vault
      </span>
    </div>
  );
}
