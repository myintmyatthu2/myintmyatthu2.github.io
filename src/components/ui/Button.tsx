import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "sm";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  children: ReactNode;
}

interface LinkProps extends BaseProps {
  href: string;
  external?: boolean;
  download?: boolean;
}

interface ActionProps extends BaseProps {
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}

export type ButtonProps = LinkProps | ActionProps;

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-[color,background-color,border-color,filter,box-shadow] duration-200 disabled:cursor-not-allowed disabled:opacity-55";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-on-accent shadow-[0_12px_40px_-16px_var(--accent)] hover:brightness-110 active:brightness-95",
  secondary:
    "border border-line bg-panel/70 text-fg hover:border-accent/50 hover:bg-panel-2",
  ghost: "text-muted hover:bg-panel-2/70 hover:text-fg",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-3 text-sm",
  sm: "px-4 py-2.5 text-[13px]",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    iconLeft,
    iconRight,
    children,
  } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in props) {
    return (
      <a
        href={props.href}
        className={classes}
        target={props.external ? "_blank" : undefined}
        rel={props.external ? "noopener noreferrer" : undefined}
        download={props.download ? "" : undefined}
      >
        {iconLeft}
        {children}
        {iconRight}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      className={classes}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
