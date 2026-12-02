import { Skeleton } from '@/components/ui/skeleton';

/** Shown while a lazily loaded page arrives. */
export function PageSkeleton() {
  return (
    <div className="container-page flex flex-col gap-6 py-16" aria-busy="true">
      <Skeleton className="h-12 w-2/3 max-w-xl rounded-2xl" />
      <Skeleton className="h-5 w-full max-w-2xl" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-40 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
