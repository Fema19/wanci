"use client";

import Image from "next/image";
import { useState } from "react";

type ImageWithFallbackProps = {
  src?: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
};

function getInitials(label: string) {
  return label
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function ImageWithFallback({
  src,
  alt,
  fallbackLabel,
  className = "",
  imageClassName = "",
  priority = false,
  sizes = "100vw",
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(!src);

  return (
    <div className={`relative overflow-hidden bg-white/60 ${className}`}>
      {src && !failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${imageClassName}`}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.96),transparent_34%),linear-gradient(135deg,#e0f2fe,#fff7ed_55%,#ffe4e6)]">
          <span className="rounded-full bg-white/70 px-4 py-3 text-lg font-bold text-sky-700 shadow-sm backdrop-blur">
            {getInitials(fallbackLabel)}
          </span>
        </div>
      )}
    </div>
  );
}
