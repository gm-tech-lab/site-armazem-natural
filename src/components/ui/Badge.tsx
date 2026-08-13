import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "secondary" | "tertiary" | "neutral" | "success" | "warning" | "danger";
  size?: "sm" | "md";
  children: React.ReactNode;
  icon?: React.ReactNode;
}

const variantClasses = {
  primary: "bg-primary/10 text-primary border border-primary/20",
  secondary: "bg-secondary/10 text-secondary border border-secondary/20",
  tertiary: "bg-tertiary/20 text-stone-900 border border-tertiary/40",
  neutral: "bg-stone-200/70 text-stone-700 border border-stone-300/60",
  success: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  warning: "bg-amber-50 text-amber-700 border border-amber-200",
  danger: "bg-rose-50 text-rose-700 border border-rose-200",
};

const sizeClasses = {
  sm: "px-2.5 py-0.5 text-xs font-medium gap-1 rounded-full",
  md: "px-3 py-1 text-xs font-semibold gap-1.5 rounded-full",
};

export const Badge: React.FC<BadgeProps> = ({
  variant = "primary",
  size = "md",
  icon,
  children,
  className = "",
  ...props
}) => {
  return (
    <span
      className={`inline-flex items-center font-body ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
