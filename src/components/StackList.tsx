import { brandIcon } from '@/content/brandIcons';
import { BrandMark } from '@/components/BrandMark';

/** "Next.js 16" -> ["Next.js", "16"]; names without a trailing version stay whole. */
function split(entry: string): [string, string | null] {
  const m = entry.match(/^(.*?)\s+(v?\d+(?:\.\d+)*)$/);
  return m ? [m[1], m[2]] : [entry, null];
}

/** A project's stack as a ruled spec list: mark, name, version. */
export function StackList({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul
      aria-label={label}
      className="grid grid-cols-1 border-t border-line sm:grid-cols-2 xl:grid-cols-3 sm:gap-x-8"
    >
      {items.map((entry) => {
        const [name, version] = split(entry);
        return (
          <li
            key={entry}
            className="flex min-w-0 items-center gap-3 border-b border-line py-3 text-ink-soft sm:py-3.5"
          >
            <span className="grid size-5 shrink-0 place-items-center text-ink">
              {brandIcon(entry) ? (
                <BrandMark name={entry} className="size-[18px]" />
              ) : (
                <span aria-hidden="true" className="size-1.5 rounded-full bg-line-strong" />
              )}
            </span>
            <span className="truncate">{name}</span>
            {version && (
              <span className="ml-auto pl-2 font-mono text-xs text-faint tabular-nums">
                {version}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
