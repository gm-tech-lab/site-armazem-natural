import React from "react";
import CircularProgress from "@mui/material/CircularProgress";

export interface LoadingStateProps {
  message?: string;
  className?: string;
  size?: number;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = "Carregando...",
  className = "",
  size = 36,
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center p-8 gap-3 text-center ${className}`}
    >
      <CircularProgress
        size={size}
        sx={{ color: "var(--color-primary, #2D4A36)" }}
      />
      {message && (
        <p className="text-sm font-medium text-stone-600">{message}</p>
      )}
    </div>
  );
};
