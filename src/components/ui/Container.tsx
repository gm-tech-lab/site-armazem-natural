import React from "react";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  clean?: boolean;
}

const sizeClasses = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-7xl",
  xl: "max-w-[1400px]",
  full: "max-w-full",
};

export const Container: React.FC<ContainerProps> = ({
  children,
  className = "",
  size = "lg",
  clean = false,
  ...props
}) => {
  return (
    <div
      className={`${clean ? "" : "mx-auto px-4 sm:px-6 lg:px-8"} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
