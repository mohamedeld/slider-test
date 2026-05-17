"use client";

import React from "react";
import Image from "next/image";
import { MapPin, Tag } from "lucide-react";
import { cn } from "@/lib/utils";

interface PropertyOverlayProps {
  title: string;
  developer: string;
  developerLogo?: string;
  location: string;
  tags?: string[];
  className?: string;
}

export const PropertyOverlay: React.FC<PropertyOverlayProps> = ({
  title,
  developer,
  developerLogo,
  location,
  tags = [],
  className,
}) => (
  <div className={cn("flex items-end justify-between", className)}>
    <div className="flex items-end gap-3">
      {developerLogo && (
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-white/30 bg-white/10 backdrop-blur-sm">
          <Image
            src={developerLogo}
            alt={developer}
            fill
            className="object-contain p-1"
          />
        </div>
      )}
      <div>
        <h2 className="text-lg font-bold leading-tight text-white drop-shadow-md">
          {title}
        </h2>
        <p className="text-sm font-medium text-white/80">by {developer}</p>
        <div className="mt-0.5 flex items-center gap-1 text-white/70">
          <MapPin size={12} />
          <span className="text-xs">{location}</span>
        </div>
      </div>
    </div>

    {tags.length > 0 && (
      <div className="flex items-center gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-sm bg-[#00a8a8] px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white"
          >
            {tag}
          </span>
        ))}
      </div>
    )}
  </div>
);
