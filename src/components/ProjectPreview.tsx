import type { ReactNode } from "react";
import { Send, ShieldCheck } from "lucide-react";
import type { Project } from "../data/portfolio";

interface ChromeProps {
  label: string;
  tag: string;
  children: ReactNode;
}

function PreviewChrome({ label, tag, children }: ChromeProps) {
  return (
    <div
      aria-hidden="true"
      className="relative h-56 overflow-hidden border-b border-line bg-[#060d18] sm:h-[15rem]"
    >
      <div className="bg-grid absolute inset-0 opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.035] via-transparent to-transparent" />
      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.015] px-4 py-2.5">
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-[#f87171]/80" />
            <span className="size-1.5 rounded-full bg-[#fbbf24]/80" />
            <span className="size-1.5 rounded-full bg-[#34d399]/80" />
          </span>
          <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-slate-400">
            {label}
          </span>
          <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[7.5px] uppercase tracking-[0.12em] text-slate-500">
            {tag}
          </span>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden p-4">
          {children}
        </div>
      </div>
    </div>
  );
}

const podRows = [
  { name: "web-0", role: "1/1" },
  { name: "api-7d9f8c", role: "1/1" },
  { name: "db-0", role: "1/1" },
];

function KubernetesPreview() {
  return (
    <PreviewChrome label="kubectl — homelab" tag="lab">
      <div className="flex h-full gap-3">
        <div className="min-w-0 flex-1 overflow-hidden rounded-lg border border-white/[0.08] bg-black/35 p-3 font-mono text-[9px] leading-[1.65]">
          <p className="truncate text-slate-500">
            <span className="text-cyan-400">$</span>{" "}
            <span className="text-slate-300">kubectl get pods -n homelab</span>
          </p>
          <div className="mt-1.5 space-y-0.5 text-slate-400">
            {podRows.map((pod) => (
              <div
                key={pod.name}
                className="flex items-center justify-between gap-2"
              >
                <span className="truncate">{pod.name}</span>
                <span className="flex shrink-0 items-center gap-1 text-emerald-400">
                  <span className="size-1 rounded-full bg-emerald-400" />
                  Running
                </span>
              </div>
            ))}
          </div>
          <p className="mt-2 truncate text-slate-500">
            <span className="text-cyan-400">$</span> kubectl describe pod/db-0
          </p>
          <p className="truncate text-slate-500">
            Events: <span className="text-slate-400">Normal Started</span>
          </p>
          <p className="truncate text-slate-500">
            <span className="text-cyan-400">$</span>{" "}
            <span className="animate-pulse">▍</span>
          </p>
        </div>
        <div className="hidden w-[4.6rem] flex-col gap-1.5 sm:flex">
          <div className="rounded-md border border-cyan-400/25 bg-cyan-400/[0.07] px-1 py-1.5 text-center font-mono text-[7px] uppercase leading-tight tracking-wider text-cyan-300">
            control
            <br />
            plane
          </div>
          <div className="mx-auto h-3 w-px bg-white/15" />
          <div className="flex justify-center gap-1">
            <span className="rounded border border-white/10 bg-white/[0.04] px-1 py-1 font-mono text-[7px] text-slate-400">
              w1
            </span>
            <span className="rounded border border-white/10 bg-white/[0.04] px-1 py-1 font-mono text-[7px] text-slate-400">
              w2
            </span>
          </div>
          <div className="mt-auto rounded-md border border-white/10 bg-white/[0.03] px-1.5 py-1 font-mono text-[7px] leading-relaxed text-slate-500">
            pods · pvc
            <br />
            configmaps
          </div>
        </div>
      </div>
    </PreviewChrome>
  );
}

function SecuritasPreview() {
  return (
    <PreviewChrome label="SecuritasBotMM" tag="RAG">
      <div className="flex h-full flex-col justify-between gap-2">
        <div className="flex justify-end">
          <p className="max-w-[85%] rounded-xl rounded-br-sm border border-violet-400/20 bg-violet-500/15 px-2.5 py-1.5 text-[10px] leading-snug text-slate-200">
            How do I recognise a phishing email?
          </p>
        </div>
        <div className="flex max-w-[94%] gap-2">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border border-violet-400/25 bg-violet-400/10 text-violet-300">
            <ShieldCheck size={11} />
          </span>
          <div className="rounded-xl rounded-bl-sm border border-white/10 bg-white/[0.04] px-2.5 py-2">
            <p className="text-[9.5px] leading-relaxed text-slate-300">
              Check the sender domain, urgency cues, and unexpected links.
              Verify through an official channel before acting.
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              <span className="rounded border border-violet-400/20 bg-violet-400/10 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-wider text-violet-300">
                RAG · retrieved
              </span>
              <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-wider text-slate-400">
                EN · MM
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-black/25 px-2.5 py-1.5 font-mono text-[8px] text-slate-500">
          Ask in English or Myanmar...
          <Send size={9} className="text-violet-300" />
        </div>
      </div>
    </PreviewChrome>
  );
}

function SafeDrivePreview() {
  return (
    <PreviewChrome label="SafeDriveVision" tag="CV">
      <div className="relative h-full overflow-hidden rounded-lg border border-white/10 bg-black/40">
        <div className="bg-grid absolute inset-0 opacity-20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(52,211,153,0.13),transparent_60%)]" />
        <svg
          viewBox="0 0 260 130"
          fill="none"
          className="absolute inset-0 h-full w-full"
        >
          <ellipse
            cx="130"
            cy="60"
            rx="27"
            ry="36"
            stroke="rgba(148,163,184,0.35)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <path
            d="M88 130c4-22 20-32 42-32s38 10 42 32"
            stroke="rgba(148,163,184,0.25)"
            strokeWidth="1"
          />
          <rect
            x="113"
            y="53"
            width="13"
            height="9"
            rx="2"
            stroke="#34d399"
            strokeWidth="1.1"
          />
          <rect
            x="134"
            y="53"
            width="13"
            height="9"
            rx="2"
            stroke="#34d399"
            strokeWidth="1.1"
          />
          <ellipse cx="119.5" cy="57.5" rx="4" ry="2" stroke="#34d399" strokeWidth="0.9" />
          <ellipse cx="140.5" cy="57.5" rx="4" ry="2" stroke="#34d399" strokeWidth="0.9" />
          <path d="M130 66v12M124 82h12" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
          <path
            d="M96 34h-8v8M164 34h8v8M96 86h-8v-8M164 86h8v-8"
            stroke="rgba(52,211,153,0.35)"
            strokeWidth="1.2"
          />
        </svg>
        <div className="absolute left-3 top-3 font-mono text-[7.5px] uppercase tracking-[0.16em] text-emerald-300/90">
          driver monitoring
        </div>
        <div className="absolute right-3 top-3 flex items-center gap-1 font-mono text-[7px] uppercase tracking-wider text-slate-400">
          <span className="size-1.5 animate-pulse rounded-full bg-red-400" />
          CAM 01
        </div>
        <div className="absolute left-3 top-9 rounded border border-emerald-400/25 bg-emerald-400/10 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-wider text-emerald-300">
          face detected
        </div>
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-md border border-white/10 bg-[#040b13]/85 px-2.5 py-1.5 backdrop-blur">
          <span className="font-mono text-[7.5px] uppercase tracking-wider text-slate-400">
            eye state
          </span>
          <span className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-wider text-emerald-300">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            open
          </span>
          <span className="font-mono text-[7.5px] uppercase tracking-wider text-slate-500">
            drowsiness: monitoring
          </span>
        </div>
      </div>
    </PreviewChrome>
  );
}

function FloodWatchPreview() {
  return (
    <PreviewChrome label="FloodWatch Geo" tag="GEO">
      <div className="relative h-full overflow-hidden rounded-lg border border-white/10 bg-[#071320]">
        <div className="bg-grid absolute inset-0 opacity-25" />
        <svg
          viewBox="0 0 260 130"
          fill="none"
          className="absolute inset-0 h-full w-full"
        >
          <path
            d="M-10 96C30 88 52 58 92 66c36 7 50 44 90 32 32-10 50-40 90-34"
            stroke="#38bdf8"
            strokeOpacity="0.55"
            strokeWidth="1.6"
          />
          <path
            d="M-10 88C30 80 52 50 92 58c36 7 50 44 90 32 32-10 50-40 90-34"
            stroke="#38bdf8"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <ellipse
            cx="100"
            cy="70"
            rx="46"
            ry="23"
            stroke="#38bdf8"
            strokeOpacity="0.12"
          />
          <ellipse
            cx="100"
            cy="70"
            rx="28"
            ry="14"
            stroke="#38bdf8"
            strokeOpacity="0.18"
          />
          <circle
            cx="90"
            cy="72"
            r="15"
            fill="rgba(251,191,36,0.13)"
            stroke="rgba(251,191,36,0.4)"
          />
          <circle cx="90" cy="72" r="4" fill="#fbbf24" />
          <circle
            cx="178"
            cy="94"
            r="10"
            fill="rgba(56,189,248,0.12)"
            stroke="rgba(56,189,248,0.35)"
          />
          <circle cx="178" cy="94" r="2.5" fill="#38bdf8" />
          <path
            d="M90 72l34-24"
            stroke="rgba(251,191,36,0.35)"
            strokeWidth="0.8"
            strokeDasharray="2 3"
          />
        </svg>
        <div className="absolute left-3 top-3 font-mono text-[7.5px] uppercase tracking-[0.16em] text-sky-300/90">
          flood risk overlay
        </div>
        <div className="absolute right-3 top-3 rounded border border-white/10 bg-black/30 px-1.5 py-1 font-mono text-[6.5px] uppercase leading-relaxed tracking-wider text-slate-400">
          <span className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-amber-400" /> high
          </span>
          <span className="mt-0.5 flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-sky-400" /> moderate
          </span>
        </div>
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
          <span className="rounded border border-white/10 bg-black/35 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-wider text-slate-400">
            Sentinel data
          </span>
          <span className="rounded border border-white/10 bg-black/35 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-wider text-slate-400">
            WorldPop
          </span>
          <span className="rounded border border-sky-400/20 bg-sky-400/10 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-wider text-sky-300">
            FastAPI
          </span>
        </div>
      </div>
    </PreviewChrome>
  );
}

export function ProjectPreview({ project }: { project: Project }) {
  switch (project.id) {
    case "homelab":
      return <KubernetesPreview />;
    case "securitas":
      return <SecuritasPreview />;
    case "safedrive":
      return <SafeDrivePreview />;
    case "floodwatch":
      return <FloodWatchPreview />;
  }
}
