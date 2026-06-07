"use client";

import Image from "next/image";
import { useState } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fallback: React.ReactNode;
}

/**
 * Wraps next/image so a failed load shows fallback instead of surfacing
 * "[object Event]" in the Next.js error overlay.
 */
export default function SafeImage({
  src,
  alt,
  fill = true,
  className,
  sizes,
  priority,
  fallback,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <>{fallback}</>;
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      className={className}
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
    />
  );
}
