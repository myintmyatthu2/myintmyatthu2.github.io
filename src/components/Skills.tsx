import {
  BrainCircuit,
  Code2,
  Container,
  Database,
  Terminal,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  skillGroups,
  skillLevelMeta,
  type SkillGroupIcon,
  type SkillLevel,
} from "../data/portfolio";
import { cn } from "../lib/cn";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const groupIcons: Record<SkillGroupIcon, LucideIcon> = {
  os: Terminal,
  devops: Container,
  delivery: Workflow,
  code: Code2,
  database: Database,
  ai: BrainCircuit,
};

const levelOrder: SkillLevel[] = ["hands-on", "familiar", "learning"];

function LevelPips({ level }: { level: SkillLevel }) {
  const meta = skillLevelMeta[level];
  return (
    <span className="flex items-center gap-2" title={meta.description}>
      <span className="flex gap-1" aria-hidden="true">
        {[1, 2, 3].map((pip) => (
          <span
            key={pip}
            className={cn(
              "size-1.5 rounded-full",
              pip <= meta.pips ? "bg-accent" : "bg-line",
            )}
          />
        ))}
      </span>
      <span className="w-[4.35rem] text-right font-mono text-[8.5px] uppercase tracking-[0.08em] text-muted">
        {meta.label}
      </span>
      <span className="sr-only"> — skill level: {meta.label}</span>
    </span>
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="03 — Technical skills"
      title="An honest snapshot of what I can do today."
      description="Grouped by domain and rated against real experience. Hands-on means I use it regularly in labs, projects, or my internship; familiar means coursework or guided practice; learning means I'm actively studying it now."
    >
      <Reveal>
        <div className="mb-6 flex flex-col gap-4 rounded-xl border border-line bg-panel/60 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-xs leading-relaxed text-muted">
            <span className="font-semibold text-fg">
              Honest self-assessment.
            </span>{" "}
            These levels reflect coursework, personal labs, projects, and
            internship work.
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {levelOrder.map((level) => {
              const meta = skillLevelMeta[level];
              return (
                <li
                  key={level}
                  className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-muted"
                >
                  <span className="flex gap-1" aria-hidden="true">
                    {[1, 2, 3].map((pip) => (
                      <span
                        key={pip}
                        className={cn(
                          "size-1.5 rounded-full",
                          pip <= meta.pips ? "bg-accent" : "bg-line",
                        )}
                      />
                    ))}
                  </span>
                  {meta.label}
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = groupIcons[group.icon];
          return (
            <Reveal key={group.title} delay={index * 60}>
              <div className="panel-card h-full p-5 transition-colors hover:border-accent/30 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-panel-2 text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[15px] font-semibold">
                      {group.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] leading-snug text-muted">
                      {group.summary}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 divide-y divide-line/70">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-3 py-2.5"
                    >
                      <span className="text-[13px] font-medium text-fg">
                        {skill.name}
                      </span>
                      <LevelPips level={skill.level} />
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
