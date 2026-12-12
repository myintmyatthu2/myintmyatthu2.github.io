import {
  ArrowRight,
  CircleCheck,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import photo from "../assets/meee.jpg";
import { site } from "../data/profile";
import { Reveal } from "./Reveal";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { Button } from "./ui/Button";

const stats = [
  { value: "100", unit: "days", label: "DevOps internship" },
  { value: "4", unit: "builds", label: "Hands-on projects" },
  { value: "Top 40", unit: "", label: "ASEAN GeoAI competition" },
];

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pb-20 pt-16 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="bg-grid absolute inset-0 opacity-60" />
        <div className="absolute -top-52 left-1/2 h-[32rem] w-[52rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[130px]" />
        <div className="absolute right-[-12rem] top-44 h-[26rem] w-[26rem] rounded-full bg-accent-2/10 blur-[120px]" />
      </div>

      <div className="shell grid items-center gap-16 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12 xl:gap-20">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-panel/70 px-3.5 py-1.5 text-[11.5px] font-medium text-muted backdrop-blur">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Open to junior DevOps &amp; systems roles
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1
              id="hero-heading"
              className="mt-6 max-w-[19ch] text-balance text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:max-w-[22ch] sm:text-5xl lg:text-[3.4rem]"
            >
              Building reliable systems through{" "}
              <span className="text-gradient">DevOps &amp; systems engineering.</span>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-6 max-w-xl text-pretty text-[15px] leading-relaxed text-muted sm:text-[17px]">
              {site.intro}
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                href="#projects"
                iconRight={<ArrowRight size={16} aria-hidden="true" />}
              >
                View my projects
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
                href="#contact"
                variant="ghost"
                iconLeft={<Mail size={15} aria-hidden="true" />}
              >
                Contact me
              </Button>
            </div>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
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
              <span className="inline-flex items-center gap-1.5 text-[13px] text-muted">
                <MapPin size={14} aria-hidden="true" className="text-accent" />
                {site.location}
              </span>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-5 border-t border-line pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dd className="flex items-baseline gap-1.5 font-display text-[1.7rem] font-semibold leading-none">
                    {stat.value}
                    {stat.unit ? (
                      <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted">
                        {stat.unit}
                      </span>
                    ) : null}
                  </dd>
                  <dt className="mt-2 text-[11.5px] leading-snug text-muted">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={180} className="lg:justify-self-end">
          <div className="relative mx-auto w-full max-w-[21rem] sm:max-w-[23rem]">
            <div
              aria-hidden="true"
              className="absolute -inset-8 -z-10 rounded-full bg-gradient-to-tr from-accent/20 via-transparent to-accent-2/20 blur-3xl"
            />

            <div className="relative">
              <div className="relative rounded-[1.8rem] border border-line bg-panel/80 p-2 shadow-[0_40px_120px_-50px_rgba(0,0,0,0.9)] backdrop-blur">
                <div className="relative overflow-hidden rounded-[1.35rem]">
                  <img
                    src={photo}
                    alt="Portrait of Myint Myat Thu"
                    width={364}
                    height={455}
                    loading="eager"
                    className="aspect-[4/5] w-full object-cover object-[center_18%] saturate-[0.92]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#030910]/55 via-transparent to-transparent"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white backdrop-blur">
                    <MapPin size={11} aria-hidden="true" />
                    {site.location}
                  </span>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="absolute -bottom-10 -left-3 hidden w-[18rem] overflow-hidden rounded-xl border border-white/10 bg-[#060c16]/95 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur sm:block lg:-left-8"
              >
                <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
                  <span className="size-2 rounded-full bg-[#f87171]" />
                  <span className="size-2 rounded-full bg-[#fbbf24]" />
                  <span className="size-2 rounded-full bg-[#34d399]" />
                  <span className="ml-2 font-mono text-[9.5px] text-slate-400">
                    homelab — kubectl
                  </span>
                </div>
                <div className="space-y-1.5 px-3.5 py-3 font-mono text-[10.5px] leading-[1.35]">
                  <p className="text-slate-500">
                    <span className="text-cyan-400">$</span> kubectl get pods -n
                    homelab
                  </p>
                  <p className="flex justify-between gap-3 text-slate-300">
                    <span>web-0</span>
                    <span className="text-emerald-400">Running</span>
                  </p>
                  <p className="flex justify-between gap-3 text-slate-300">
                    <span>api-7d9f8c</span>
                    <span className="text-emerald-400">Running</span>
                  </p>
                  <p className="flex justify-between gap-3 text-slate-300">
                    <span>db-0</span>
                    <span className="text-emerald-400">Running</span>
                  </p>
                  <p className="text-slate-500">
                    <span className="text-cyan-400">$</span>{" "}
                    <span className="animate-pulse">▍</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9 flex items-center justify-between gap-4 px-1 sm:mt-14">
              <div>
                <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-accent">
                  100-day internship · completed
                </p>
                <p className="mt-1.5 font-display text-lg font-semibold">
                  {site.name}
                </p>
                <p className="mt-0.5 text-[11px] text-muted">
                  {site.title} · {site.location}
                </p>
              </div>
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-500">
                <CircleCheck size={17} aria-hidden="true" />
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
