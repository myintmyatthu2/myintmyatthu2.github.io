import type { ReactNode } from "react";
import { cn } from "../lib/cn";
import { Reveal } from "./Reveal";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("relative py-20 sm:py-24 lg:py-28", className)}
    >
      <div className="shell">
        <Reveal>
          <div className="max-w-2xl">
            <p className="section-label">
              <span className="h-px w-8 bg-accent/70" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2
              id={`${id}-heading`}
              className="mt-4 text-balance text-3xl font-semibold leading-[1.12] sm:text-4xl lg:text-[2.65rem]"
            >
              {title}
            </h2>
            {description ? (
              <p className="mt-4 text-pretty text-[15px] leading-relaxed text-muted sm:text-base">
                {description}
              </p>
            ) : null}
          </div>
        </Reveal>
        <div className="mt-11 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}
