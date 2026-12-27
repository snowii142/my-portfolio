import Link from 'next/link';
import { profile } from '@/content/profile';
import { Container } from '@/components/ui';
import { LocalTime } from '@/components/LocalTime';

export function SiteFooter() {
  return (
    <footer className="pb-8">
      <Container>
        <div className="flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="font-mono text-ink">{'{ps}'}</span> {profile.name}{' '}
            ©{new Date().getFullYear()}
          </p>
          <p className="flex items-center gap-6">
            <span>
              <LocalTime /> ICT, {profile.location}
            </span>
            <Link href="/#top" className="text-ink-soft transition-colors hover:text-ink">
              Back to top ↑
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}
