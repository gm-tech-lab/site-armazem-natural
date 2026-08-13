import React from "react";
import { Container, ContainerProps } from "./Container";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  variant?: "default" | "surface" | "primary" | "secondary" | "dark";
  padding?: "none" | "sm" | "md" | "lg" | "xl";
  containerSize?: ContainerProps["size"];
  containerClassName?: string;
  /** Estica a seção para pelo menos a altura da tela e centraliza o conteúdo verticalmente —
   * usado nas seções da home para dar a sensação de "uma tela por assunto" ao rolar. Se o
   * conteúdo for mais alto que a tela (ex: grade de produtos), a seção cresce normalmente. */
  fullHeight?: boolean;
}

const variantClasses = {
  default: "bg-neutral-bg text-neutral-text",
  surface: "bg-surface text-neutral-text border-y border-stone-200/60",
  primary: "bg-primary text-white",
  secondary: "bg-secondary text-white",
  dark: "bg-stone-900 text-stone-100",
};

const paddingClasses = {
  none: "py-0",
  sm: "py-8 md:py-12",
  md: "py-12 md:py-16",
  lg: "py-16 md:py-24",
  xl: "py-20 md:py-32",
};

export const Section: React.FC<SectionProps> = ({
  children,
  className = "",
  variant = "default",
  padding = "md",
  containerSize = "lg",
  containerClassName = "",
  fullHeight = false,
  ...props
}) => {
  return (
    <section
      className={`${variantClasses[variant]} ${paddingClasses[padding]} ${fullHeight ? "min-h-[calc(100svh-9rem)] flex items-center" : ""} ${className}`}
      {...props}
    >
      <Container size={containerSize} className={`${fullHeight ? "w-full" : ""} ${containerClassName}`}>
        {children}
      </Container>
    </section>
  );
};
