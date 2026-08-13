"use client";

import React, { useState } from "react";
import Image, { type ImageProps } from "next/image";
import ImageIcon from "@mui/icons-material/Image";

export interface OptimizedImageProps extends Omit<ImageProps, "onLoad" | "src"> {
  /** Muitos produtos ainda não têm foto real — `src` aceita ausência. */
  src?: string | null;
  fallbackSrc?: string;
  containerClassName?: string;
}

function Placeholder({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10 text-primary/60 p-2 text-center gap-1"
    >
      <ImageIcon fontSize="medium" />
    </div>
  );
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  className = "",
  containerClassName = "",
  fallbackSrc,
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const resolvedSrc = src || fallbackSrc || null;

  return (
    <div className={`relative overflow-hidden bg-stone-200/80 ${containerClassName}`}>
      {resolvedSrc && isLoading && !hasError && <div className="absolute inset-0 animate-pulse bg-stone-200" />}

      {!resolvedSrc || hasError ? (
        <Placeholder label={alt} />
      ) : (
        <Image
          src={resolvedSrc}
          alt={alt}
          className={`transition-opacity duration-300 ${isLoading ? "opacity-0" : "opacity-100"} ${className}`}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
          {...props}
        />
      )}
    </div>
  );
};
