import { Terminal } from "lucide-react";
import { navLinks, site } from "../data/profile";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="shell py-10 sm:py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5"
              aria-label="Myint Myat Thu — back to top"
            >
              <span className="grid size-8 place-items-center rounded-lg border border-line bg-panel-2 text-accent">
                <Terminal size={15} strokeWidth={2.2} aria-hidden="true" />
              </span>
              <span className="font-mono text-[13px] font-semibold tracking-tight">
                ~/myint
              </span>
            </a>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Aspiring DevOps &amp; Systems Engineer. Building reliable systems
              through Linux, containers, infrastructure, and automation.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="grid size-8 place-items-center rounded-lg border border-line bg-panel/70 text-muted transition-colors hover:border-accent/40 hover:text-fg"
              >
                <GitHubIcon className="size-[15px]" />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="grid size-8 place-items-center rounded-lg border border-line bg-panel/70 text-muted transition-colors hover:border-accent/40 hover:text-fg"
              >
                <LinkedInIcon className="size-[15px]" />
              </a>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-10 gap-y-2 sm:grid-cols-4 lg:flex lg:gap-6"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium text-muted transition-colors hover:text-fg"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-9 flex flex-col gap-3 border-t border-line pt-6 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-x-2">
            <span>Built with React, TypeScript, Vite &amp; Tailwind CSS.</span>
            <span aria-hidden="true">·</span>
            <a href="#top" className="transition-colors hover:text-fg">
              Back to top
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
