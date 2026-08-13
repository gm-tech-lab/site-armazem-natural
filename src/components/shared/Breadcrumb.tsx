import React from "react";
import Link from "next/link";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav aria-label="Trilha de navegação">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-stone-500">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1">
              {item.href && !isLast ? (
                <Link href={item.href} className="hover:text-primary transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className="text-stone-700">
                  {item.label}
                </span>
              )}
              {!isLast && <ChevronRightIcon sx={{ fontSize: 14 }} aria-hidden />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
