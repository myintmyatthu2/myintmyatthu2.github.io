import { useState } from "react";
import {
  Check,
  CircleCheck,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { site, targetRoles } from "../data/profile";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { Button } from "./ui/Button";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="08 — Contact"
      title="Let's build reliable systems together."
      description="I'm looking for a junior DevOps or systems role where I can contribute, learn from experienced engineers, and earn responsibility for real systems over time."
    >
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-line bg-panel p-6 sm:p-9 lg:p-11">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="bg-grid absolute inset-0 opacity-30" />
            <div className="absolute -left-24 -top-24 size-72 rounded-full bg-accent/10 blur-[100px]" />
            <div className="absolute -bottom-24 -right-20 size-72 rounded-full bg-accent-2/10 blur-[100px]" />
          </div>

          <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel-2/70 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                Open to junior roles
              </p>
              <h3 className="mt-5 max-w-lg text-balance font-display text-2xl font-semibold leading-tight sm:text-[1.9rem]">
                Have a role where I can learn fast and contribute seriously?
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
                The fastest way to reach me is email. I'm happy to share more
                about my internship, projects, and how I approach learning
                infrastructure.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button
                  href={`mailto:${site.email}`}
                  iconLeft={<Mail size={15} aria-hidden="true" />}
                >
                  Email me
                </Button>
                <Button
                  href={site.resumeUrl}
                  download
                  variant="secondary"
                  iconLeft={<Download size={15} aria-hidden="true" />}
                >
                  Download resume
                </Button>
                <Button
                  onClick={copyEmail}
                  variant="ghost"
                  size="sm"
                  iconLeft={
                    copied ? (
                      <Check size={14} aria-hidden="true" />
                    ) : (
                      <Copy size={14} aria-hidden="true" />
                    )
                  }
                >
                  {copied ? "Copied" : "Copy email"}
                </Button>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-[13px] font-medium text-muted transition-colors hover:text-fg"
                >
                  <span className="grid size-8 place-items-center rounded-lg border border-line bg-panel/70 transition-colors group-hover:border-accent/40 group-hover:text-accent">
                    <GitHubIcon className="size-[15px]" />
                  </span>
                  GitHub
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-[13px] font-medium text-muted transition-colors hover:text-fg"
                >
                  <span className="grid size-8 place-items-center rounded-lg border border-line bg-panel/70 transition-colors group-hover:border-accent/40 group-hover:text-accent">
                    <LinkedInIcon className="size-[15px]" />
                  </span>
                  LinkedIn
                </a>
                <a
                  href={`tel:${site.phone}`}
                  className="group inline-flex items-center gap-2 text-[13px] font-medium text-muted transition-colors hover:text-fg"
                >
                  <span className="grid size-8 place-items-center rounded-lg border border-line bg-panel/70 transition-colors group-hover:border-accent/40 group-hover:text-accent">
                    <Phone size={14} aria-hidden="true" />
                  </span>
                  {site.phoneDisplay}
                </a>
                <span className="inline-flex items-center gap-1.5 text-[13px] text-muted">
                  <MapPin size={14} aria-hidden="true" className="text-accent" />
                  {site.location}
                </span>
              </div>

              <p className="mt-5 font-mono text-[10px] text-muted">
                {site.email} · {site.phoneDisplay}
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-panel-2/50 p-5 sm:p-6">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                Roles I'm targeting
              </p>
              <ul className="mt-4 space-y-2.5">
                {targetRoles.map((role) => (
                  <li
                    key={role}
                    className="flex items-center gap-2.5 text-[13px] font-medium text-fg"
                  >
                    <CircleCheck
                      size={14}
                      aria-hidden="true"
                      className="shrink-0 text-accent"
                    />
                    {role}
                  </li>
                ))}
              </ul>

              <dl className="mt-5 space-y-3 border-t border-line pt-4 text-[11.5px]">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted">Base</dt>
                  <dd className="font-medium text-fg">{site.location}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted">Time zone</dt>
                  <dd className="font-medium text-fg">{site.timezone}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted">Internship</dt>
                  <dd className="font-medium text-fg">Completed · 100 days</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
