import { profile } from '@/content/profile';
import { t } from '@/i18n/ui';
import { RevealGroup, RevealItem } from '@/components/motion';
import { ArrowUpRight, Container, DownloadIcon } from '@/components/ui';

/** Close on the address itself, set as large as the page allows. */
export function Contact() {
  const [user, domain] = profile.email.split('@');
  return (
    <section aria-labelledby="contact" className="relative isolate pt-24 pb-16 sm:pt-36 sm:pb-24">
      {/* Horizon: a wide nebula rising from the foot of the page. */}
      <div aria-hidden="true" className="space-sky">
        <div className="space-glow glow-violet right-[-15%] bottom-[-45%] left-[-15%] h-[110%]" />
      </div>
      <Container>
        <RevealGroup>
          <RevealItem>
            <h2 id="contact" className="text-lg text-muted sm:text-xl">
              {t.contact.lead}
            </h2>
          </RevealItem>
          <RevealItem>
            <a
              href={`mailto:${profile.email}`}
              className="mt-6 block text-[clamp(1.9rem,6vw,6.25rem)] leading-none tracking-[-0.05em] wrap-break-word decoration-accent decoration-2 underline-offset-[0.12em] transition-colors hover:text-white hover:underline"
            >
              {user}
              <wbr />@{domain}
            </a>
          </RevealItem>
          <RevealItem className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm">
            <p className="inline-flex items-center gap-2 text-ink">
              <span className="pulsar relative size-1.5 rounded-full bg-live text-live" />
              {t.contact.status}
            </p>
            <a
              href={profile.cvPath}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1 text-ink-soft transition-colors hover:text-ink"
            >
              {t.contact.resume}
              <ArrowUpRight className="size-3.5" />
            </a>
            <a
              href={profile.cvPath}
              download
              className="inline-flex items-center gap-1.5 text-ink-soft transition-colors hover:text-ink"
            >
              <DownloadIcon className="size-3.5" />
              {t.contact.downloadCv}
            </a>
          </RevealItem>
        </RevealGroup>
      </Container>
    </section>
  );
}
