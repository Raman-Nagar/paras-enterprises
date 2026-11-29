import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "dark" | "outline-dark" | "outline-light";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkButtonProps = BaseProps & {
  href: string;
  external?: boolean;
  ariaLabel?: string;
};

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[#E87532] text-[#171B20] hover:bg-[#F08647] border border-[#E87532] hover:border-[#F08647]",
  secondary:
    "bg-white text-[#171B20] hover:bg-[#F7F6F2] border border-white",
  dark:
    "bg-[#171B20] text-white hover:bg-[#252C33] border border-[#171B20]",
  "outline-dark":
    "bg-transparent text-[#20252B] border border-[#20252B]/25 hover:border-[#171B20] hover:bg-[#171B20] hover:text-white",
  "outline-light":
    "bg-transparent text-white border border-white/30 hover:border-white hover:bg-white/10"
};

const sizeClasses: Record<Size, string> = {
  sm: "min-h-10 px-4 py-2 text-xs",
  md: "min-h-12 px-6 py-3 text-xs sm:text-[13px]",
  lg: "min-h-[52px] px-7 py-3.5 text-xs sm:text-sm"
};

const baseClasses =
  "inline-flex items-center justify-center gap-2.5 font-semibold tracking-[0.08em] uppercase transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

export function Button(props: ButtonProps | LinkButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className = "",
    children
  } = props;

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={props.ariaLabel}
          className={classes}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={props.href} aria-label={props.ariaLabel} className={classes}>
        {children}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    className: _c,
    children: _ch,
    type = "button",
    ...rest
  } = props;
  void _v;
  void _s;
  void _c;
  void _ch;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
