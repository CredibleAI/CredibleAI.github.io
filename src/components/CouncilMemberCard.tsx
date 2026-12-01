"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CouncilMember } from "@/types/team";

interface CouncilMemberCardProps {
  member: CouncilMember;
}

const SOCIAL_ICONS: {
  key: keyof NonNullable<CouncilMember["socialLinks"]>;
  label: string;
  icon: string;
}[] = [
  { key: "linkedin", label: "LinkedIn", icon: "/images/icons/linkedin-icon.svg" },
  { key: "googleScholar", label: "Google Scholar", icon: "/images/icons/google-scholar-icon.svg" },
  { key: "website", label: "Website", icon: "/images/icons/website-icon.svg" },
];

// Spans five rows of the parent grid through subgrid, so names, affiliations, bios and links line up across columns. The portrait is 204 by 280, as on the team leader cards.
export default function CouncilMemberCard({ member }: CouncilMemberCardProps) {
  const [imageError, setImageError] = useState(false);
  const hasPhoto = Boolean(member.imageUrl) && !imageError;
  // The academic title takes its own line, so every name is two lines and the rows stay even.
  const firstSpace = member.name.indexOf(" ");
  const hasTitle = firstSpace > 0 && member.name.slice(0, firstSpace).endsWith(".");
  const title = hasTitle ? member.name.slice(0, firstSpace) : "";
  const fullName = hasTitle ? member.name.slice(firstSpace + 1) : member.name;

  return (
    <div className="grid grid-rows-subgrid row-span-5 gap-y-3 items-start content-start pb-14">
      {hasPhoto ? (
        <div className="relative h-[280px] w-[204px] mb-2">
          <Image
            src={member.imageUrl}
            alt={member.imageAlt}
            fill
            sizes="204px"
            className="object-cover"
            onError={() => setImageError(true)}
          />
        </div>
      ) : (
        <div className="h-[280px] w-[204px] mb-2 bg-[#f5f5f5] flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-24 h-24 text-[#a3a3a3]"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M20 21a8 8 0 0 0-16 0" />
          </svg>
        </div>
      )}
      <p className="font-sans text-xl font-normal leading-[1.2] tracking-[-0.2px] text-[#001f33]">
        {title && <span className="block">{title}</span>}
        <span className="block">{fullName}</span>
      </p>
      <p className="font-mono text-sm font-normal uppercase leading-[1.4] tracking-[0.3px] text-[#001f33]">
        {member.affiliations.map((a) => (
          <span key={a} className="block">
            {a}
          </span>
        ))}
      </p>
      <p className="font-sans text-sm font-normal leading-[1.6] tracking-[-0.14px] text-[#001f33]">
        {member.bio}
      </p>
      <div className="flex gap-3 items-center">
        {SOCIAL_ICONS.map(({ key, label, icon }) => {
          const value = member.socialLinks?.[key];
          if (!value || value.trim() === "") return null;
          return (
            <Link
              key={key}
              href={value}
              target="_blank"
              rel="noopener noreferrer"
              className="w-5 h-5 relative shrink-0"
            >
              <span className="sr-only">{label}</span>
              <Image src={icon} alt={label} fill className="object-contain" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
