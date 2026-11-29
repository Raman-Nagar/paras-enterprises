import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  theme?: "light" | "dark";
  align?: "left" | "split";
  aside?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = "light",
  align = "split",
  aside
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={
        align === "split"
          ? "flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-12"
          : "max-w-3xl"
      }
    >
      <div className="max-w-2xl">
        <div className="mb-4 inline-flex items-center gap-2.5">
          <span className="h-1.5 w-6 bg-[#E87532]" aria-hidden="true" />
          <span
            className={`text-[11px] font-bold tracking-[0.2em] uppercase ${
              isDark ? "text-white/75" : "text-[#5C636B]"
            }`}
          >
            {eyebrow}
          </span>
        </div>
        <h2
          className={`font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-[44px] ${
            isDark ? "text-white" : "text-[#20252B]"
          }`}
        >
          {title}
        </h2>
      </div>

      {(description || aside) && (
        <div className={align === "split" ? "max-w-md lg:pb-1" : "mt-4 max-w-2xl"}>
          {description && (
            <p
              className={`text-sm leading-relaxed sm:text-[15px] ${
                isDark ? "text-white/70" : "text-[#5C636B]"
              }`}
            >
              {description}
            </p>
          )}
          {aside && <div className="mt-4">{aside}</div>}
        </div>
      )}
    </div>
  );
}
