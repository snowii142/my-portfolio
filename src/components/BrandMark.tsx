import { brandIcon } from '@/content/brandIcons';

/** A tool's monochrome mark in currentColor, or nothing when there is none. */
export function BrandMark({ name, className = 'size-4' }: { name: string; className?: string }) {
  const icon = brandIcon(name);
  if (!icon) return null;
  return (
    <svg
      viewBox={icon.viewBox}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      fill="currentColor"
      // Static marks from src/content/brandIcons.ts, no user input.
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  );
}
