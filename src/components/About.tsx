import {
  BadgeCheck,
  BriefcaseBusiness,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";
import { site, education, internship, targetRoles } from "../data/profile";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const facts = [
  {
    icon: GraduationCap,
    label: "Education",
    value: education.school,
    detail: `${education.field} · ${education.status}`,
  },
  {
    icon: BriefcaseBusiness,
    label: "Internship",
    value: internship.organization,
    detail: `${internship.role} · ${internship.duration} · ${internship.status}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: site.location,
    detail: `Working remotely across ${site.timezone}`,
  },
  {
    icon: BadgeCheck,
    label: "Open to",
    value: "Junior DevOps & systems roles",
    detail: targetRoles.join(" · "),
  },
];

const focusAreas = [
  "Linux",
  "Docker",
  "Kubernetes",
  "Systems administration",
  "CI/CD",
  "Automation",
];

const currentlyLearning = [
  { name: "GitOps workflows", note: "Foundations and practice" },
  { name: "Helm & Kustomize", note: "Packaging Kubernetes workloads" },
  { name: "Terraform", note: "Next step on the roadmap" },
  { name: "Networking foundations", note: "Protocols and troubleshooting" },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="01 — About"
      title="A builder's mindset, grounded in fundamentals."
      description="I care about the layer beneath the application — the operating systems, networks, containers, and pipelines that keep software dependable."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="panel-card h-full p-6 sm:p-8">
            <div className="space-y-4 text-[15px] leading-relaxed text-muted">
              <p>
                I'm{" "}
                <span className="font-semibold text-fg">{site.name}</span>, a
                Computer Science graduate from the{" "}
                <span className="text-fg">{education.school}</span>. My
                interests sit at the intersection of systems, automation, and
                systems infrastructure — the work that keeps applications
                reliable once they leave a laptop.
              </p>
              <p>
                I completed a{" "}
                <span className="text-fg">
                  100-day DevOps internship at Yoma Bank Head Office
                </span>
                , where I independently handled an end-to-end project —
                development, taking it online, and deploying it to production —
                with Kubernetes as the main focus. Working inside a professional
                banking IT environment taught me that reliability is as much
                about clear communication and process as it is about tooling.
              </p>
              <p>
                Beyond my degree, I learn by building: a Kubernetes home lab,
                containerized services, and projects that connect
                infrastructure, automation, and machine learning. I'm now
                looking for a junior DevOps or systems role where I can
                contribute, absorb feedback,
                and grow into an engineer who can be trusted with production
                systems.
              </p>
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Focus areas
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <li key={area} className="chip">
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-6 lg:col-span-5">
          <Reveal delay={90}>
            <div className="panel-card p-6 sm:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                At a glance
              </p>
              <ul className="mt-5 space-y-5">
                {facts.map((fact) => (
                  <li key={fact.label} className="flex gap-3.5">
                    <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-panel-2 text-accent">
                      <fact.icon size={16} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                        {fact.label}
                      </p>
                      <p className="mt-1 text-sm font-medium leading-snug text-fg">
                        {fact.value}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted">
                        {fact.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative overflow-hidden rounded-2xl border border-accent/20 bg-accent-soft p-6">
              <div
                aria-hidden="true"
                className="absolute -right-6 -top-6 size-24 rounded-full bg-accent/10 blur-2xl"
              />
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                <Sparkles size={13} aria-hidden="true" />
                Currently learning
              </p>
              <ul className="mt-4 space-y-3">
                {currentlyLearning.map((item) => (
                  <li key={item.name} className="flex items-start justify-between gap-3">
                    <span className="text-sm font-medium text-fg">
                      {item.name}
                    </span>
                    <span className="max-w-[10.5rem] text-right text-[11px] leading-snug text-muted">
                      {item.note}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-accent/15 pt-4 text-xs leading-relaxed text-muted">
                Self-directed, with notes and labs kept in public where
                possible.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
