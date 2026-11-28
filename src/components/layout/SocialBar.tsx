"use client";

import Link from "next/link";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { LuMail } from "react-icons/lu";
import type { SiteSettingsData } from "@/lib/globals/types";

interface SocialBarProps {
  settings?: SiteSettingsData;
}

/**
 * 360° Virtual Tour Icon
 * Displays a bold 360° emblem with a smooth panoramic rotation arc underneath.
 */
function Icon360(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <text
        x="12"
        y="9.5"
        textAnchor="middle"
        dominantBaseline="central"
        fill="currentColor"
        stroke="none"
        fontSize="9"
        fontWeight="900"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-0.3px"
      >
        360°
      </text>
      <path d="M3.5 16.5c2.8 2.8 14.2 2.8 17 0" />
      <polyline points="17.5 15 20.5 16.5 17.5 19" />
    </svg>
  );
}

export default function SocialBar({ settings }: SocialBarProps) {
  const contact = settings?.contact;
  const social = settings?.socialProfiles;

  const phone = contact?.phone || "+91 89324 92348";
  const phoneUrl = `tel:${phone.replace(/\s+/g, "")}`;

  const email = contact?.email || "fahiz.k.dev@gmail.com";
  const emailUrl = `mailto:${email}`;

  const rawWhatsapp = social?.whatsapp || "+9199009031290321";
  const whatsappUrl = rawWhatsapp.startsWith("http")
    ? rawWhatsapp
    : `https://wa.me/${rawWhatsapp.replace(/[^0-9]/g, "")}`;

  // 360° Virtual Tour destination
  const tourUrl =
    contact?.virtualTourUrl ||
    settings?.globalActions?.floatingActions?.find((a) =>
      a.label?.toLowerCase().includes("360") ||
      a.label?.toLowerCase().includes("tour") ||
      a.label?.toLowerCase().includes("virtual")
    )?.link?.href ||
    "#virtual-tour";

  const isTourExternal = tourUrl.startsWith("http") || tourUrl.startsWith("//");

  const links = [
    {
      id: "phone",
      label: contact?.phone ? `Call: ${contact.phone}` : "Call Us",
      href: phoneUrl,
      icon: FaPhoneAlt,
      iconClass: "h-4 w-4 sm:h-4.5 sm:w-4.5",
      isExternal: false,
    },
    {
      id: "email",
      label: contact?.email || "Email Us",
      href: emailUrl,
      icon: LuMail,
      iconClass: "h-5 w-5 sm:h-5.5 sm:w-5.5",
      isExternal: false,
    },
    {
      id: "whatsapp",
      label: "Chat on WhatsApp",
      href: whatsappUrl,
      icon: FaWhatsapp,
      iconClass: "h-5 w-5 sm:h-5.5 sm:w-5.5",
      isExternal: true,
    },
    {
      id: "virtual-tour",
      label: "360° Virtual Tour",
      href: tourUrl,
      icon: Icon360,
      iconClass: "h-5 w-5 sm:h-5.5 sm:w-5.5",
      isExternal: isTourExternal,
    },
  ];

  return (
    <div className="fixed right-2 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-1.5">

      {/* Social Bar */}
      <aside
        aria-label="Floating Contact & Social Bar"
        className="flex flex-col items-center justify-evenly
      w-[42px] h-[140px]
      bg-primary text-white
      rounded-lg border border-white/40
      shadow-md transition-all duration-300"
      >
        {links
          .filter(({ id }) => ["phone", "email", "whatsapp"].includes(id))
          .map(({ id, label, href, icon: Icon, isExternal }) => (
            <div key={id} className="group relative flex items-center justify-center">
              <Link
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="flex items-center justify-center w-7 h-7 text-white
              hover:scale-110 active:scale-95 transition-transform rounded-md"
              >
                <Icon className="w-4 h-4" />
              </Link>

              <span
                role="tooltip"
                className="pointer-events-none absolute right-full mr-2 hidden md:block
              whitespace-nowrap rounded-md bg-gray-950 px-2 py-1
              text-[10px] text-white shadow-lg opacity-0
              group-hover:opacity-100 transition-all"
              >
                {label}
              </span>
            </div>
          ))}
      </aside>

      {/* Separate 360° Bar */}
      <div className="group relative flex items-center justify-center">
        <Link
          href={tourUrl}
          target={isTourExternal ? "_blank" : undefined}
          rel={isTourExternal ? "noopener noreferrer" : undefined}
          aria-label="360° Virtual Tour"
          className="flex items-center justify-center
        w-[42px] h-[38px]
        bg-primary text-white rounded-lg
        border border-white/40 shadow-md
        hover:scale-105 transition-all"
        >
          <Icon360 className="w-5 h-5" />
        </Link>
      </div>

    </div>
  );
}
