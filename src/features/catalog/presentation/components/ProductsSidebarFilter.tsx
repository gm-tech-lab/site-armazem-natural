import React from "react";
import type { ComponentType } from "react";
import type { SvgIconProps } from "@mui/material/SvgIcon";

export interface ProductsFilterOption {
  value: string;
  label: string;
  icon?: ComponentType<SvgIconProps>;
}

interface ProductsSidebarFilterProps {
  options: ProductsFilterOption[];
  active: string;
  onChange: (value: string) => void;
}

export const ProductsSidebarFilter: React.FC<ProductsSidebarFilterProps> = ({ options, active, onChange }) => {
  return (
    <nav aria-label="Filtrar produtos">
      {/* Desktop: lista vertical fixa na lateral */}
      <ul className="hidden md:flex md:flex-col md:gap-1">
        {options.map((option) => {
          const isActive = option.value === active;
          const Icon = option.icon;
          return (
            <li key={option.value}>
              <button
                type="button"
                onClick={() => onChange(option.value)}
                aria-current={isActive ? "true" : undefined}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isActive ? "bg-primary text-white" : "text-stone-600 hover:bg-stone-100"
                }`}
              >
                {Icon && <Icon fontSize="small" />}
                {option.label}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Mobile: chips roláveis na horizontal */}
      <ul className="flex md:hidden gap-2 overflow-x-auto pb-1 -mx-4 px-4">
        {options.map((option) => {
          const isActive = option.value === active;
          const Icon = option.icon;
          return (
            <li key={option.value} className="shrink-0">
              <button
                type="button"
                onClick={() => onChange(option.value)}
                aria-current={isActive ? "true" : undefined}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "border-primary bg-primary text-white"
                    : "border-stone-200 bg-surface text-stone-600 hover:bg-stone-100"
                }`}
              >
                {Icon && <Icon fontSize="small" />}
                {option.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
