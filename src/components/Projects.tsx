import { ArrowUpRight, Lock } from "lucide-react";
import { projects, type Project, type ProjectAccent } from "../data/portfolio";
import { cn } from "../lib/cn";
import { GitHubIcon } from "./BrandIcons";
import { ProjectPreview } from "./ProjectPreview";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { Button } from "./ui/Button";

const accentStyles: Record<
  ProjectAccent,
  { tag: string; hover: string; glow: string }
> = {
  cyan: {
    tag: "border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300",
    hover: "hover:border-cyan-400/35",
    glow: "hover:shadow-[0_30px_80px_-50px_rgba(34,211,238,0.55)]",
  },
  violet: {
    tag: "border-violet-500/25 bg-violet-500/10 text-violet-600 dark:text-violet-300",
    hover: "hover:border-violet-400/35",
    glow: "hover:shadow-[0_30px_80px_-50px_rgba(167,139,250,0.55)]",
  },
  emerald: {
    tag: "border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
    hover: "hover:border-emerald-400/35",
    glow: "hover:shadow-[0_30px_80px_-50px_rgba(52,211,153,0.55)]",
  },
  sky: {
    tag: "border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-300",
    hover: "hover:border-sky-400/35",
    glow: "hover:shadow-[0_30px_80px_-50px_rgba(56,189,248,0.55)]",
  },
};

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-auto border-t border-line pt-5">
      <div className="flex flex-wrap items-center gap-2">
        {project.repo ? (
          <Button
            href={project.repo}
            external
            size="sm"
            variant="secondary"
            iconLeft={<GitHubIcon className="size-4" />}
            iconRight={<ArrowUpRight size={13} aria-hidden="true" />}
          >
            Repository
          </Button>
        ) : (
          <span
            aria-label="Repository link pending — this project is not published yet"
            title="Repository link will be added when this project is published"
            className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-line bg-panel-2/50 px-4 py-2.5 text-[13px] font-semibold text-muted"
          >
            <GitHubIcon className="size-4" />
            Repository
            <span className="rounded border border-line px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider text-muted">
              link pending
            </span>
          </span>
        )}

        {project.demo ? (
          <Button
            href={project.demo}
            external
            size="sm"
            iconRight={<ArrowUpRight size={13} aria-hidden="true" />}
          >
            Live demo
          </Button>
        ) : null}
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const accent = accentStyles[project.accent];

  return (
    <Reveal delay={index * 70} className="h-full">
      <article
        aria-labelledby={`project-${project.id}-title`}
        className={cn(
          "group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel transition-all duration-300 hover:-translate-y-1",
          accent.hover,
          accent.glow,
        )}
      >
        <ProjectPreview project={project} />

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em]",
                accent.tag,
              )}
            >
              {project.tag}
            </span>
          </div>

          <h3
            id={`project-${project.id}-title`}
            className="mt-3 font-display text-xl font-semibold leading-snug"
          >
            {project.title}
          </h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
            {project.tagline}
          </p>

          <dl className="mt-5 space-y-3.5">
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                Problem
              </dt>
              <dd className="mt-1 text-[12.5px] leading-relaxed text-muted">
                {project.problem}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                Solution
              </dt>
              <dd className="mt-1 text-[12.5px] leading-relaxed text-muted">
                {project.solution}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                My contribution
              </dt>
              <dd className="mt-1 text-[12.5px] leading-relaxed text-muted">
                {project.contribution}
              </dd>
            </div>
          </dl>

          {project.topics ? (
            <div className="mt-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                Practiced topics
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {project.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-md border border-line bg-panel-2/60 px-2 py-1 font-mono text-[9px] text-muted"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="chip !px-2.5 !py-1 !text-[10.5px]"
              >
                {tech}
              </li>
            ))}
          </ul>

          <ProjectLinks project={project} />
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="04 — Projects"
      title="Labs and projects that turn concepts into systems."
      description="Personal and academic work, each built to answer a concrete question or solve a real problem. This is personal experience, not production deployment experience."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      <Reveal delay={120}>
        <p className="mt-6 flex items-start gap-2 text-[11.5px] leading-relaxed text-muted">
          <Lock size={13} aria-hidden="true" className="mt-0.5 shrink-0" />
          Repository and live-demo buttons appear only when a real, public URL
          exists. Project previews are illustrative interface mockups, not
          screenshots of production data.
        </p>
      </Reveal>
    </Section>
  );
}
