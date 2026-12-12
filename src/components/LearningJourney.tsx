import { cn } from "../lib/cn";
import { journey, type JourneyStatus } from "../data/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const statusMeta: Record<
  JourneyStatus,
  { label: string; className: string }
> = {
  "hands-on": {
    label: "Hands-on",
    className:
      "border-accent/25 bg-accent-soft text-accent",
  },
  learning: {
    label: "Learning",
    className:
      "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  },
  next: {
    label: "Up next",
    className: "border-line bg-panel-2 text-muted",
  },
};

export function LearningJourney() {
  return (
    <Section
      id="journey"
      eyebrow="07 — Learning journey"
      title="The roadmap from fundamentals to systems engineering."
      description="A living learning plan, not a list of claims. Statuses reflect where I am today and update as each milestone is completed."
      className="border-y border-line bg-panel/30"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {journey.map((step, index) => {
          const status = statusMeta[step.status];
          return (
            <Reveal
              key={step.title}
              delay={index * 45}
              className="h-full"
            >
              <div className="group relative flex h-full flex-col rounded-2xl border border-line bg-panel p-5 transition-colors hover:border-accent/30">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "rounded-full border px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em]",
                      status.className,
                    )}
                  >
                    {status.label}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                  {step.description}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-auto block pt-5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted/70"
                >
                  stage {String(index + 1).padStart(2, "0")} / 08
                </span>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
