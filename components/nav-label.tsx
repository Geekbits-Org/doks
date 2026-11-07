import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';

export function NavLabel({
  name,
  badge,
}: {
  name: ReactNode;
  badge: string;
}) {
  return (
    <>
      {name}
      <Badge
        variant="secondary"
        className="ml-auto rounded-full px-2 py-0 text-xs font-normal"
      >
        {badge}
      </Badge>
    </>
  );
}
