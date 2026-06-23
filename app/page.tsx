import content from "@/content.json";

const { hero, links, about, projects, writing, experience, philosophy, now, footer } =
  content;

/* — small building blocks ———————————————————————————————— */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 font-mono text-[0.75rem] uppercase tracking-[0.12em] text-muted">
      {children}
    </h2>
  );
}

function Section({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line pt-8">
      <SectionLabel>{label}</SectionLabel>
      {children}
    </section>
  );
}

function OutLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-line decoration-1 underline-offset-[3px] transition-colors hover:decoration-ink"
    >
      {children}
    </a>
  );
}

/** A human label for a project's call-to-action, derived from its URL. */
function ctaLabel(url: string) {
  if (url.includes("github.com")) return "View on GitHub";
  const host = url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
  return `Visit ${host}`;
}

/* — page ———————————————————————————————————————————————— */

export default function Page() {
  const social = [
    { label: "X", href: links.x },
    { label: "LinkedIn", href: links.linkedin },
    { label: "GitHub", href: links.github },
    { label: "Email", href: `mailto:${links.email}` },
  ];

  return (
    <main className="mx-auto max-w-[36.375rem] px-6 py-20 sm:py-24">
      {/* Hero */}
      <header>
        <h1 className="text-[1.5rem] font-semibold leading-tight tracking-tight text-ink">
          {hero.name}
        </h1>
        <p className="mt-2 font-serif text-[1.1875rem] italic text-ink">
          {hero.tagline}
        </p>
        <p className="mt-4 max-w-[34ch] text-[1.0625rem] text-ink sm:max-w-none">
          {hero.intro}
        </p>

        <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.9375rem]">
          {social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="text-muted underline decoration-line decoration-1 underline-offset-[3px] transition-colors hover:text-ink hover:decoration-ink"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </header>

      <div className="mt-14 space-y-12">
        {/* Selected Projects */}
        <Section label="Selected Projects">
          <ul className="divide-y divide-line">
            {projects.map((p) => (
              <li key={p.title} className="py-5 first:pt-0 last:pb-0">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-semibold text-ink">
                    {p.url ? <OutLink href={p.url}>{p.title}</OutLink> : p.title}
                  </h3>
                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 font-mono text-[0.8125rem] text-muted transition-colors hover:text-ink"
                    >
                      {ctaLabel(p.url)} &rarr;
                    </a>
                  )}
                </div>
                <p className="mt-1.5 leading-snug text-ink">{p.summary}</p>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">
                  {p.points.join("  ·  ")}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        {/* Writing */}
        <Section label="Writing">
          <ul className="divide-y divide-line">
            {writing.map((w) => (
              <li
                key={w.title}
                className="flex items-baseline justify-between gap-5 py-3"
              >
                <span className="text-ink">
                  {w.url ? <OutLink href={w.url}>{w.title}</OutLink> : w.title}
                </span>
                {w.date ? (
                  <span className="shrink-0 font-mono text-[0.8125rem] tabular-nums text-muted">
                    {w.date}
                  </span>
                ) : (
                  <span className="shrink-0 font-mono text-[0.6875rem] uppercase tracking-wider text-muted">
                    Soon
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Section>

        {/* About */}
        <Section label="About">
          <div className="space-y-4 text-ink">
            {about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Section>

        {/* Experience */}
        <Section label="Experience">
          <ul className="space-y-6">
            {experience.map((e) => (
              <li key={e.company}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-semibold text-ink">{e.company}</h3>
                  <span className="shrink-0 font-mono text-[0.8125rem] text-muted">
                    {e.period}
                  </span>
                </div>
                <p className="text-[0.9375rem] text-muted">{e.role}</p>
                <p className="mt-1.5 text-ink">{e.description}</p>
              </li>
            ))}
          </ul>
        </Section>

        {/* Philosophy */}
        <Section label="Philosophy">
          <ul className="space-y-2 text-ink">
            {philosophy.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </Section>

        {/* Now */}
        <Section label="Now">
          <ul className="space-y-2 text-ink">
            {now.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </Section>
      </div>

      {/* Footer */}
      <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-7 text-[0.9375rem] text-muted">
        <span className="font-serif italic text-ink">{footer.note}</span>
        <nav className="flex flex-wrap gap-x-5 gap-y-1.5">
          {social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </footer>
    </main>
  );
}
