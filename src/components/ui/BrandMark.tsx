import Link from "next/link";

interface BrandMarkProps {
  variant?: "dark" | "light";
  size?: "sm" | "md";
}

export function BrandMark({ variant = "dark", size = "md" }: BrandMarkProps) {
  const isLight = variant === "light";
  const boxSize = size === "sm" ? "h-8 w-8" : "h-9 w-9";

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E87532]"
    >
      <span
        className={`relative flex shrink-0 items-center justify-center ${boxSize} ${
          isLight ? "bg-white/10 border border-white/15" : "bg-[#171B20]"
        } transition-colors duration-200 group-hover:border-[#E87532]`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <path
            d="M14 50V14H38C44.6274 14 50 19.3726 50 26C50 32.6274 44.6274 38 38 38H24V50H14Z"
            fill="#FFFFFF"
          />
          <rect x="24" y="22" width="14" height="8" fill={isLight ? "#171B20" : "#171B20"} />
          <rect x="34" y="42" width="16" height="8" fill="#E87532" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-[family-name:var(--font-display)] text-sm font-extrabold tracking-[0.2em] sm:text-base ${
            isLight ? "text-white" : "text-[#171B20]"
          }`}
        >
          PARAS
        </span>
        <span
          className={`mt-1 text-[9px] font-semibold tracking-[0.34em] ${
            isLight ? "text-white/75" : "text-[#5C636B]"
          }`}
        >
          ENTERPRISES
        </span>
        <span className="sr-only"> — Home</span>
      </span>
    </Link>
  );
}
