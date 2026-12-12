import { useEffect, useState } from "react";
import { Download, Menu, Moon, Sun, Terminal, X } from "lucide-react";
import { navLinks, site } from "../data/profile";
import { cn } from "../lib/cn";
import type { Theme } from "../hooks/useTheme";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { Button } from "./ui/Button";

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = window.scrollY + window.innerHeight * 0.35;
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4;

      let current = "";
      for (const section of sections) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = `#${section.id}`;
      }
      if (atBottom) current = `#${sections[sections.length - 1].id}`;
      setActive(current);
    };
    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled
          ? "border-line bg-canvas/85 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.55)] backdrop-blur-xl"
          : "border-line/40 bg-canvas/60 backdrop-blur-md",
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-lg py-1"
          aria-label="Myint Myat Thu — back to top"
        >
          <span className="grid size-9 place-items-center rounded-lg border border-line bg-panel-2 text-accent transition-colors group-hover:border-accent/40">
            <Terminal size={17} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span className="leading-none">
            <span className="block font-mono text-[13px] font-semibold tracking-tight">
              ~/myint
            </span>
            <span className="mt-1 block font-mono text-[8.5px] uppercase tracking-[0.2em] text-muted">
              devops · systems
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "true" : undefined}
              className={cn(
                "relative rounded-md px-3 py-2 text-[13px] font-medium transition-colors",
                active === link.href
                  ? "text-fg"
                  : "text-muted hover:text-fg",
              )}
            >
              {link.label}
              {active === link.href ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-accent to-accent-2"
                />
              ) : null}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="grid size-9 place-items-center rounded-lg border border-line bg-panel/70 text-muted transition-colors hover:border-accent/40 hover:text-fg"
          >
            {theme === "dark" ? (
              <Sun size={16} aria-hidden="true" />
            ) : (
              <Moon size={16} aria-hidden="true" />
            )}
          </button>

          <Button
            href={site.resumeUrl}
            download
            size="sm"
            variant="secondary"
            className="hidden sm:inline-flex"
            iconLeft={<Download size={14} aria-hidden="true" />}
          >
            Resume
          </Button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="grid size-9 place-items-center rounded-lg border border-line bg-panel/70 text-muted transition-colors hover:text-fg lg:hidden"
          >
            {menuOpen ? (
              <X size={17} aria-hidden="true" />
            ) : (
              <Menu size={17} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav"
          className="border-t border-line bg-canvas/95 backdrop-blur-xl lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="shell flex flex-col gap-1 py-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active === link.href
                    ? "bg-panel-2 text-fg"
                    : "text-muted hover:bg-panel-2/70 hover:text-fg",
                )}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex flex-wrap gap-2 border-t border-line pt-4">
              <Button
                href={site.resumeUrl}
                download
                size="sm"
                variant="secondary"
                iconLeft={<Download size={14} aria-hidden="true" />}
              >
                Resume
              </Button>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-[13px] font-semibold text-muted transition-colors hover:text-fg"
              >
                <GitHubIcon className="size-4" />
                GitHub
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-[13px] font-semibold text-muted transition-colors hover:text-fg"
              >
                <LinkedInIcon className="size-4" />
                LinkedIn
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
