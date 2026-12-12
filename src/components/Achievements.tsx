import { useEffect, useRef, useState } from "react";
import { Globe2, Maximize2, Medal, Trophy, X } from "lucide-react";
import prizePhoto from "../assets/prize.jpg";
import { achievements } from "../data/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const icons = [Trophy, Globe2, Medal];

const prizeAlt =
  "Myint Myat Thu holding a Third Prize award and certificate at the 2026 University Project Show.";

function PrizeLightbox({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="prize-dialog-title"
      onClose={onClose}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          dialogRef.current?.close();
        }
      }}
      className="m-auto max-h-[92vh] w-[min(94vw,52rem)] max-w-none overflow-y-auto rounded-2xl border border-line bg-panel p-3 text-fg shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <div onClick={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-4 px-1 pb-3 pt-2">
          <div>
            <h3
              id="prize-dialog-title"
              className="text-sm font-semibold text-fg"
            >
              University project prize — 2026
            </h3>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">
              Third Prize · University Project Show
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close prize photo"
            className="grid size-8 shrink-0 place-items-center rounded-lg border border-line bg-panel-2 text-muted transition-colors hover:text-fg"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>
        <img
          src={prizePhoto}
          alt={prizeAlt}
          className="mx-auto block max-h-[76vh] w-auto max-w-full rounded-xl object-contain"
        />
      </div>
    </dialog>
  );
}

export function Achievements() {
  const [photoOpen, setPhotoOpen] = useState(false);

  return (
    <Section
      id="achievements"
      eyebrow="06 — Achievements"
      title="Milestones that raised the bar."
      description="Two prizes won for university projects, plus results from problem-solving challenges in AI and geospatial technology. Certificates are published in the Education section when available; remaining details are added once verified."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {achievements.map((achievement, index) => {
          const Icon = icons[index] ?? Trophy;
          return (
            <Reveal key={achievement.title} delay={index * 70} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-accent/30">
                <div
                  aria-hidden="true"
                  className="absolute -right-8 -top-8 size-28 rounded-full bg-accent/5 blur-2xl transition-colors group-hover:bg-accent/10"
                />
                <div className="flex items-start justify-between">
                  <span className="grid size-10 place-items-center rounded-xl border border-line bg-panel-2 text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                    0{index + 1}
                  </span>
                </div>

                <p className="mt-7 font-display text-[2.35rem] font-semibold leading-none text-gradient">
                  {achievement.stat}
                </p>
                <h3 className="mt-3 font-display text-[15px] font-semibold leading-snug">
                  {achievement.title}
                </h3>
                <p className="mt-1 text-xs text-muted">
                  {achievement.context}
                </p>
                <p className="mt-5 border-t border-line pt-3 font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.1em] text-muted">
                  {achievement.note}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={220}>
        <div className="mt-4 grid overflow-hidden rounded-2xl border border-line bg-panel lg:grid-cols-[0.9fr_1.1fr]">
          <button
            type="button"
            onClick={() => setPhotoOpen(true)}
            aria-haspopup="dialog"
            aria-label="View the university project prize photo"
            className="group relative block aspect-[4/5] w-full overflow-hidden sm:aspect-[3/4] lg:aspect-auto lg:min-h-[24rem]"
          >
            <img
              src={prizePhoto}
              alt={prizeAlt}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-[center_30%] transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
            />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-black/45 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-white backdrop-blur">
              <Maximize2 size={11} aria-hidden="true" />
              View photo
            </span>
          </button>

          <div className="flex flex-col justify-center p-6 sm:p-8">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
              Prize presentation · 2026
            </p>
            <h3 className="mt-3 max-w-md font-display text-xl font-semibold leading-snug sm:text-2xl">
              On stage with one of my two university project prizes.
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              Receiving a Third Prize award and certificate at the 2026
              University Project Show — one of the two project prizes won during
              university.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              <li className="chip">Third Prize</li>
              <li className="chip">University Project Show</li>
              <li className="chip">2026</li>
            </ul>
          </div>
        </div>
      </Reveal>

      {photoOpen ? (
        <PrizeLightbox onClose={() => setPhotoOpen(false)} />
      ) : null}
    </Section>
  );
}
