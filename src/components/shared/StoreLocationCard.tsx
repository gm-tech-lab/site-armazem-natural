import React from "react";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { siteConfig, type StoreLocation } from "@/config/site";

interface StoreLocationCardProps {
  location: StoreLocation;
}

export const StoreLocationCard: React.FC<StoreLocationCardProps> = ({ location }) => {
  const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(location.address)}&output=embed`;

  return (
    <div className="flex flex-col bg-surface border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
      <div className="aspect-video w-full">
        <iframe
          src={embedUrl}
          title={`Mapa de localização — ${location.label}`}
          loading="lazy"
          className="w-full h-full border-0"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="p-5 flex flex-col gap-2.5">
        <h3 className="font-headline text-lg font-semibold text-primary">{location.label}</h3>
        <p className="flex items-start gap-2 text-sm text-stone-600">
          <LocationOnIcon fontSize="small" className="text-secondary shrink-0 mt-0.5" />
          {location.address}
        </p>
        <p className="flex items-start gap-2 text-sm text-stone-600">
          <AccessTimeIcon fontSize="small" className="text-secondary shrink-0 mt-0.5" />
          <span>
            {siteConfig.hours.weekdays}
            <br />
            {siteConfig.hours.saturday}
          </span>
        </p>
        <a
          href={location.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-primary hover:text-primary-hover underline underline-offset-2 mt-1 w-fit"
        >
          Ver rota no mapa
        </a>
      </div>
    </div>
  );
};
