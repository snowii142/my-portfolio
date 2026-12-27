import Link from 'next/link';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { t } from '@/i18n/ui';
import { ArrowUpRight } from '@/components/ui';

const links = [
  { href: '/#work', label: t.nav.work, count: projects.length },
  { href: '/#experience', label: t.nav.experience },
  { href: '/#skills', label: t.nav.skills },
  { href: '/#about', label: t.nav.about },
  { href: '/#contact', label: t.nav.contact },
];

/** Top bar laid over the page's first screen; it scrolls away with it. */
export function SiteHeader() {
  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-40 text-white">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-5 py-5 sm:px-10 sm:py-7">
        <Link
          href="/#top"
          className="pointer-events-auto flex items-baseline gap-2.5 text-[15px] tracking-tight"
          aria-label={`${profile.name}, ${t.nav.home}`}
        >
          <span aria-hidden="true" className="font-mono text-sm">
            {'{ps}'}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>
        <nav aria-label="Sections" className="pointer-events-auto">
          <ul className="flex items-center gap-5 text-[15px] sm:gap-9">
            {links.map((link, i) => (
              <li key={link.href} className={i === 0 || i === 4 ? '' : 'hidden md:block'}>
                <Link
                  href={link.href}
                  className="relative opacity-80 transition-opacity hover:opacity-100"
                >
                  {link.label}
                  {link.count !== undefined && (
                    <sup className="ml-1 font-mono text-[10px] opacity-70">
                      ({link.count})
                    </sup>
                  )}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={profile.cvPath}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1 border-b border-current pb-0.5"
              >
                {t.nav.cv}
                <ArrowUpRight className="size-3.5" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
