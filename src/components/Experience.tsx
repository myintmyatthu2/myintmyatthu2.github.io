import { useEffect, useRef, useState } from "react";
import {
  Boxes,
  Building2,
  CalendarDays,
  CircleCheck,
  Code2,
  Globe,
  Maximize2,
  MessageSquare,
  Rocket,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import yoma1 from "../assets/yoma1.jpg";
import yoma2 from "../assets/yoma2.jpg";
import { internship } from "../data/profile";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

interface InternshipPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  alt: string;
}

const internshipPhotos: InternshipPhoto[] = [
  {
    id: "yoma-presentation",
    src: yoma1,
    title: "Presentation session",
    caption: "Internal presentation during the internship.",
    alt: "An internship presentation session in a training room at Yoma Bank Head Office.",
  },
  {
    id: "yoma-team",
    src: yoma2,
    title: "Internship group",
    caption: "With the internship group at Yoma Bank Head Office.",
    alt: "Myint Myat Thu standing with the internship group in front of the Yoma Bank sign at the head office.",
  },
];

function InternshipLightbox({
  photo,
  onClose,
}: {
  photo: InternshipPhoto;
  onClose: () => void;
}) {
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
      aria-labelledby="internship-dialog-title"
      onClose={onClose}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          dialogRef.current?.close();
        }
      }}
      className="m-auto max-h-[92vh] w-[min(94vw,58rem)] max-w-none overflow-y-auto rounded-2xl border border-line bg-panel p-3 text-fg shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <div onClick={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-4 px-1 pb-3 pt-2">
          <div>
            <h3
              id="internship-dialog-title"
              className="text-sm font-semibold text-fg"
            >
              {photo.title}
            </h3>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">
              {photo.caption}
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close internship photo"
            className="grid size-8 shrink-0 place-items-center rounded-lg border border-line bg-panel-2 text-muted transition-colors hover:text-fg"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>
        <img
          src={photo.src}
          alt={photo.alt}
          className="mx-auto block max-h-[76vh] w-auto max-w-full rounded-xl object-contain"
        />
      </div>
    </dialog>
  );
}

const deliverySteps = [
  { icon: Code2, label: "Development", note: "Built the project" },
  { icon: Globe, label: "Go live", note: "Pushed it online" },
  { icon: Rocket, label: "Production", note: "Deployed with Kubernetes" },
];

const takeaways = [
  {
    icon: Building2,
    title: "Professional IT environment",
    description:
      "Worked within the pace, structure, and standards of a banking IT office.",
  },
  {
    icon: UserCheck,
    title: "Independent ownership",
    description:
      "Handled the entire project on my own, from development through release.",
  },
  {
    icon: Code2,
    title: "End-to-end delivery",
    description:
      "Built the project, took it online, and deployed it to production.",
  },
  {
    icon: Boxes,
    title: "Kubernetes focus",
    description: "Centered the deployment work on Kubernetes.",
  },
  {
    icon: Rocket,
    title: "Production release",
    description:
      "Completed a production deployment in a professional banking environment.",
  },
  {
    icon: Users,
    title: "Senior mentorship",
    description:
      "Learned from senior engineers and adapted to their feedback.",
  },
  {
    icon: ShieldCheck,
    title: "Process & standards",
    description:
      "Adapted to documented processes and professional expectations.",
  },
  {
    icon: MessageSquare,
    title: "Professional communication",
    description:
      "Developed presentation, documentation, and workplace communication habits.",
  },
];

const themes = [
  "Independent ownership",
  "End-to-end delivery",
  "Kubernetes",
  "Production deployment",
  "Professional standards",
  "Technical communication",
];

export function Experience() {
  const [activePhoto, setActivePhoto] = useState<InternshipPhoto | null>(null);

  return (
    <Section
      id="experience"
      eyebrow="02 — Experience"
      title="From learning the workflow to owning a delivery."
      description="A completed 100-day internship inside a banking IT environment — including an end-to-end project delivered independently from development to production, with Kubernetes as the main focus."
      className="border-y border-line bg-panel/30"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="panel-card relative h-full overflow-hidden p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
            />
            <div className="flex items-start justify-between gap-4">
              <span className="grid size-12 place-items-center rounded-xl border border-accent/20 bg-accent-soft text-accent">
                <Building2 size={22} aria-hidden="true" />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400">
                <CircleCheck size={11} aria-hidden="true" />
                Completed
              </span>
            </div>

            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              {internship.duration} internship
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold">
              {internship.role}
            </h3>
            <p className="mt-1 text-sm text-muted">
              {internship.organization}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="chip">
                <CalendarDays size={13} aria-hidden="true" />
                {internship.duration}
              </span>
              <span className="chip">
                <CircleCheck size={13} aria-hidden="true" />
                {internship.status}
              </span>
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                <span>Day 01</span>
                <span>Day 100</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-panel-2">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-accent to-accent-2" />
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
                <CircleCheck
                  size={13}
                  aria-hidden="true"
                  className="text-emerald-500"
                />
                Internship successfully completed
              </p>
            </div>

            <p className="mt-8 border-t border-line pt-5 text-xs leading-relaxed text-muted">
              This summary intentionally stays at a high level. No confidential
              banking systems, customer data, or internal company details are
              included.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <div className="panel-card h-full p-6 sm:p-8">
            <p className="text-[15px] leading-relaxed text-muted">
              {internship.summary} It was my first experience of the ownership
              and reliability standards expected when a project goes live.
            </p>

            <div className="mt-6 rounded-xl border border-accent/20 bg-accent-soft/60 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                  Independently delivered
                </p>
                <span className="inline-flex items-center gap-1 rounded-md border border-accent/20 bg-panel/60 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-accent">
                  <Boxes size={11} aria-hidden="true" />
                  Kubernetes focus
                </span>
              </div>
              <ol className="mt-3.5 grid grid-cols-3 gap-2">
                {deliverySteps.map((step) => (
                  <li
                    key={step.label}
                    className="rounded-lg border border-line/70 bg-panel/50 p-2.5"
                  >
                    <step.icon
                      size={14}
                      aria-hidden="true"
                      className="text-accent"
                    />
                    <p className="mt-2 text-[11px] font-semibold leading-snug text-fg">
                      {step.label}
                    </p>
                    <p className="mt-0.5 text-[9.5px] leading-snug text-muted">
                      {step.note}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <h3 className="mt-8 font-display text-lg font-semibold">
              What I took away
            </h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {takeaways.map((item) => (
                <li
                  key={item.title}
                  className="rounded-xl border border-line bg-panel-2/40 p-3.5"
                >
                  <div className="flex items-center gap-2">
                    <item.icon
                      size={14}
                      aria-hidden="true"
                      className="text-accent"
                    />
                    <p className="text-[12.5px] font-semibold text-fg">
                      {item.title}
                    </p>
                  </div>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>

            <ul className="mt-6 flex flex-wrap gap-1.5">
              {themes.map((theme) => (
                <li
                  key={theme}
                  className="rounded-md border border-line bg-panel-2/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-muted"
                >
                  {theme}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <Reveal delay={180}>
        <div className="panel-card mt-6 p-5 sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-semibold">
                Internship moments
              </h3>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted">
                Photos from my time at Yoma Bank Head Office. Shared at a high
                level — no confidential systems or customer data are visible.
              </p>
            </div>
            <span className="chip">Proof of participation</span>
          </div>

          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {internshipPhotos.map((photo) => (
              <li key={photo.id}>
                <button
                  type="button"
                  onClick={() => setActivePhoto(photo)}
                  aria-haspopup="dialog"
                  aria-label={`View photo: ${photo.title}`}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-line bg-panel-2 text-left"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
                  />
                  <span className="absolute inset-x-0 bottom-0 block p-4">
                    <span className="block text-sm font-semibold text-white">
                      {photo.title}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-white/75">
                      {photo.caption}
                    </span>
                  </span>
                  <span className="absolute right-3 top-3 grid size-7 place-items-center rounded-md border border-white/20 bg-black/45 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 size={12} aria-hidden="true" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {activePhoto ? (
        <InternshipLightbox
          photo={activePhoto}
          onClose={() => setActivePhoto(null)}
        />
      ) : null}
    </Section>
  );
}
