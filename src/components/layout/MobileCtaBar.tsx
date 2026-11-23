"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, FileText } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

/** Phones only: a fixed bar with Call and Free quote, so visitors from ads can enquire without opening the menu. */
export default function MobileCtaBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/quote") || pathname?.startsWith("/ev-charging/checkout")) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-mist-200 bg-white/95 px-3 py-2.5 shadow-[0_-4px_16px_rgba(10,23,48,0.08)] backdrop-blur-md sm:hidden">
      <div className="flex gap-2.5">
        <a
          href={siteConfig.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-navy-900 px-4 py-3 text-sm font-semibold text-navy-900"
        >
          <Phone className="h-4 w-4" /> Call us
        </a>
        <Link
          href="/quote"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-solar-500 px-4 py-3 text-sm font-semibold text-navy-950"
        >
          <FileText className="h-4 w-4" /> Free quote
        </Link>
      </div>
    </div>
  );
}
