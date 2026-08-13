import React from "react";
import Link, { LinkProps } from "next/link";

export interface LinkButtonProps
  extends LinkProps,
    Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> {
  variant?: "primary" | "secondary" | "tertiary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const variantClasses = {
  primary:
    "bg-primary text-white hover:bg-primary-hover active:scale-[0.98] shadow-sm hover:shadow-md",
  secondary:
    "bg-secondary text-white hover:bg-secondary-hover active:scale-[0.98] shadow-sm hover:shadow-md",
  tertiary:
    "bg-tertiary text-stone-900 font-semibold hover:bg-tertiary-hover active:scale-[0.98] shadow-sm",
  outline:
    "border-2 border-primary text-primary hover:bg-primary hover:text-white active:scale-[0.98]",
  ghost:
    "text-neutral-text hover:bg-stone-200/60 active:scale-[0.98]",
};

const sizeClasses = {
  sm: "px-3.5 py-1.5 text-xs font-medium gap-1.5 rounded-lg",
  md: "px-5 py-2.5 text-sm font-semibold gap-2 rounded-xl",
  lg: "px-7 py-3.5 text-base font-semibold gap-2.5 rounded-2xl",
};

export const LinkButton: React.FC<LinkButtonProps> = ({
  href,
  variant = "primary",
  size = "md",
  leftIcon,
  rightIcon,
  children,
  className = "",
  ...props
}) => {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center font-body transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2 cursor-pointer ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
    </Link>
  );
};
