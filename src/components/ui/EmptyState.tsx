import React from "react";
import InboxIcon from "@mui/icons-material/Inbox";
import { Button, ButtonProps } from "./Button";

export interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  actionVariant?: ButtonProps["variant"];
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = "Nenhum item encontrado",
  description = "Não encontramos resultados para esta exibição no momento.",
  icon,
  actionLabel,
  onAction,
  actionVariant = "primary",
  className = "",
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center p-10 text-center max-w-lg mx-auto rounded-3xl bg-stone-50 border border-dashed border-stone-300 ${className}`}
    >
      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4 shadow-inner">
        {icon || <InboxIcon fontSize="large" />}
      </div>
      <h3 className="text-lg font-semibold text-stone-800 mb-1">{title}</h3>
      <p className="text-sm text-stone-500 max-w-sm mb-5">{description}</p>
      {actionLabel && onAction && (
        <Button variant={actionVariant} size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
