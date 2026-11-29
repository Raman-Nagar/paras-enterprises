"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight, ClipboardList, X } from "lucide-react";
import { primaryNavigation } from "@/data/navigation";
import { businessConfig } from "@/data/business";
import { BrandMark } from "@/components/ui/BrandMark";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
  quoteCount: number;
  onOpenQuoteDrawer: () => void;
}

export function MobileNavigation({
  isOpen,
  onClose,
  pathname,
  quoteCount,
  onOpenQuoteDrawer
}: MobileNavigationProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      id="mobile-navigation-drawer"
      aria-label="Mobile navigation menu"
      className="mobile-drawer"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div className="mobile-drawer-panel ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-[#171B20] text-white shadow-2xl">
        <div>
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
            <BrandMark variant="light" size="sm" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center border border-white/15 text-white transition-colors hover:border-[#E87532] hover:text-[#E87532]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="px-6 py-6">
            <ul className="divide-y divide-white/10">
              {primaryNavigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={onClose}
                      className={`flex min-h-12 items-center justify-between py-3.5 text-base font-medium transition-colors ${
                        isActive
                          ? "text-[#E87532]"
                          : "text-white/90 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="space-y-3 border-t border-white/10 bg-[#252C33] p-6">
          {quoteCount > 0 && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenQuoteDrawer();
              }}
              className="flex min-h-12 w-full items-center justify-between border border-white/20 bg-white/5 px-5 py-3 text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:border-[#E87532]"
            >
              <span className="inline-flex items-center gap-2">
                <ClipboardList className="h-4 w-4 text-[#E87532]" aria-hidden="true" />
                View Quote List
              </span>
              <span className="bg-[#E87532] px-2 py-0.5 text-[11px] font-bold text-[#171B20]">
                {quoteCount}
              </span>
            </button>
          )}

          <Link
            href="/contact"
            onClick={onClose}
            className="flex min-h-12 w-full items-center justify-between bg-[#E87532] px-5 py-3 text-xs font-bold tracking-[0.1em] text-[#171B20] uppercase transition-colors hover:bg-[#F08647]"
          >
            <span>Get a Quote</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <p className="pt-1 text-[11px] leading-relaxed text-white/55">
            {businessConfig.city}, {businessConfig.state} · {businessConfig.positioning}
          </p>
        </div>
      </div>
    </dialog>
  );
}
