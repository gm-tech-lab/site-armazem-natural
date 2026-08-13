import React from "react";

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
  font?: "headline" | "body";
  children: React.ReactNode;
}

// Uma escala abaixo no mobile (<640px) em relação ao que já era usado — os
// tamanhos a partir de md ficam iguais a antes, só ganham um degrau sm:
// intermediário pra não pular direto do mobile pro desktop.
const sizeClasses = {
  sm: "text-base sm:text-lg md:text-xl font-semibold tracking-tight",
  md: "text-lg sm:text-xl md:text-2xl font-semibold tracking-tight",
  lg: "text-xl sm:text-2xl md:text-3xl font-bold tracking-tight",
  xl: "text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight",
  "2xl": "text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight",
  "3xl": "text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-none",
};

export const Heading: React.FC<HeadingProps> = ({
  as: Component = "h2",
  size = "lg",
  font = "headline",
  children,
  className = "",
  ...props
}) => {
  const fontClass = font === "headline" ? "font-headline" : "font-body";
  return (
    <Component
      className={`${fontClass} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};
