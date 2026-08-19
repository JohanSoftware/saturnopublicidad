import Link from "next/link";
import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type BaseProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  icon?: LucideIcon;
  className?: string;
};

type ButtonAsLink = BaseProps & {
  href: string;
  external?: boolean;
  onClick?: never;
};

type ButtonAsButton = BaseProps & {
  href?: undefined;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit";
};

type ButtonProps = ButtonAsLink | ButtonAsButton;

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold tracking-tight transition-all duration-200 focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  primary:
    "bg-brand-yellow text-brand-black hover:bg-brand-yellow-dim active:scale-[0.98] hover:shadow-[0_8px_24px_-8px_rgba(255,212,0,0.55)]",
  secondary:
    "bg-transparent text-brand-white border border-white/25 hover:border-brand-yellow hover:text-brand-yellow active:scale-[0.98]",
  ghost: "bg-white/5 text-brand-white hover:bg-white/10 active:scale-[0.98]",
};

const sizes = {
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-base",
};

export default function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    icon: Icon,
    className,
  } = props;

  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in props && props.href) {
    const { href, external } = props;
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
          {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
        {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
      </Link>
    );
  }

  const { onClick, type = "button" } = props as ButtonAsButton;
  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
      {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}
