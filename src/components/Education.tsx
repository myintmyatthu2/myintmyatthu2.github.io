import { Award, ExternalLink, GraduationCap } from "lucide-react";
import { certifications } from "../data/portfolio";
import { education } from "../data/profile";
import { CertificateGallery } from "./CertificateGallery";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="05 — Education & certifications"
      title="Foundations, credentials, and continuous learning."
      description="A Computer Science education paired with structured courses in machine learning, systems practice, production delivery, and geospatial AI."
      className="border-y border-line bg-panel/30"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="panel-card relative h-full overflow-hidden p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 size-40 rounded-full bg-accent/5 blur-3xl"
            />
            <div className="flex items-start justify-between gap-4">
              <span className="grid size-12 place-items-center rounded-xl border border-accent/20 bg-accent-soft text-accent">
                <GraduationCap size={23} aria-hidden="true" />
              </span>
              <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-emerald-500">
                Graduated
              </span>
            </div>

            <h3 className="mt-6 font-display text-xl font-semibold leading-snug">
              {education.school}
            </h3>
            <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-accent">
              {education.field} · {education.status}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {education.description}
            </p>

            <div className="mt-7 border-t border-line pt-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                Building on
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {[
                  "Computer science core",
                  "Applied machine learning",
                  "Backend systems",
                  "Systems thinking",
                ].map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <div className="panel-card h-full p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-semibold">
                  Relevant learning &amp; credentials
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Structured programs and courses that support my engineering
                  foundation.
                </p>
              </div>
              <Award
                size={20}
                aria-hidden="true"
                className="shrink-0 text-accent"
              />
            </div>

            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {certifications.map((certification) => (
                <li
                  key={certification.name}
                  className="flex items-start gap-3 rounded-xl border border-line bg-panel-2/40 p-3.5 transition-colors hover:border-accent/30"
                >
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-line bg-panel text-accent">
                    <Award size={14} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-semibold leading-snug text-fg">
                      {certification.name}
                    </p>
                    <p className="mt-1 text-[11px] text-muted">
                      {certification.issuer}
                    </p>
                    {certification.url ? (
                      <a
                        href={certification.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 text-[10.5px] font-semibold text-accent hover:underline"
                      >
                        Verify credential
                        <ExternalLink size={10} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-5 border-t border-line pt-4 text-[11px] leading-relaxed text-muted">
              Credential verification links are added only when a verified
              certificate URL is available.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="mt-6">
        <CertificateGallery />
      </div>
    </Section>
  );
}
