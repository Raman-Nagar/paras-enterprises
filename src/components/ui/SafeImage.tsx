"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { Building2 } from "lucide-react";

interface SafeImageProps extends Omit<ImageProps, "onError"> {
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackLabel,
  ...props
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-[#252C33] p-6 text-center text-white/70 ${className}`}
      >
        <Building2 className="h-7 w-7 text-[#E87532]" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wider uppercase">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
      {...props}
    />
  );
}
