"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "./Icons";
import { WA } from "@/lib/site";
import { FIRST_TRIAL, priceLabel } from "@/lib/packages";

export default function MobileActionBar() {
  const pathname = usePathname();
  if (pathname === "/book") return null;

  const bookingHref = pathname === "/" ? "/book" : "/classes?trial=1#book";

  return (
    <nav className="mobile-bar" aria-label="Quick actions">
      <Link href={bookingHref} className="mobile-bar__item mobile-bar__item--primary">
        Book First Trial · {priceLabel(FIRST_TRIAL)}
      </Link>
      <a
        href={WA.question}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-bar__item mobile-bar__item--wa"
        aria-label="Questions? WhatsApp us"
      >
        <WhatsAppIcon width={20} height={20} />
      </a>
    </nav>
  );
}
