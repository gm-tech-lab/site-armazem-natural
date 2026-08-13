"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

interface TrackProductViewProps {
  slug: string;
  category: string;
  hasPrice: boolean;
}

/** Dispara `product_view` uma vez, ao montar — a página em si é Server Component. */
export function TrackProductView({ slug, category, hasPrice }: TrackProductViewProps) {
  useEffect(() => {
    trackEvent("product_view", { product_slug: slug, category, has_price: hasPrice });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só na montagem desta página
  }, []);

  return null;
}
