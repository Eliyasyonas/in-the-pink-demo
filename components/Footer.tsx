import Link from "next/link";
import Wordmark from "./Wordmark";
import { ArrowRight, ArrowUpRight, MailIcon, WhatsAppIcon } from "./Icons";
import { SITE, WA } from "@/lib/site";

const FOOTER_NAV = [
  { href: "/classes", label: "Classes" },
  { href: "/spa", label: "Spa" },
  { href: "/cafe", label: "Cafe" },
  { href: "/menu", label: "Menu" },
  { href: "/#experiences", label: "Experiences" },
];

export default function Footer({
  bookHref = "/classes?trial=1#book",
}: {
  bookHref?: string;
}) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="footer-brand__link" aria-label="In The Pink — home">
              <Wordmark />
            </Link>
            <p>{SITE.tagline}</p>
            <nav className="footer-nav" aria-label="Footer">
              {FOOTER_NAV.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-col">
            <h2 className="footer-title">Visit</h2>
            <address>
              {SITE.addressLine1}
              <br />
              {SITE.addressLine2}
            </address>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="footer-link">
              Get directions <ArrowUpRight />
            </a>
            <p className="footer-parking">
              Parking: WhatsApp us on <a href={WA.parking}>{SITE.phoneDisplay}</a>. Yango Taxi
              drop-off welcome.
            </p>
          </div>

          <div className="footer-col">
            <h2 className="footer-title">Contact</h2>
            <a href={WA.question} target="_blank" rel="noopener noreferrer" className="footer-link">
              <WhatsAppIcon width={16} height={16} />
              WhatsApp {SITE.phoneDisplay}
            </a>
            <a href={`mailto:${SITE.email}`} className="footer-link">
              <MailIcon width={16} height={16} />
              {SITE.email}
            </a>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="footer-link">
              Instagram {SITE.instagramHandle}
            </a>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="footer-link">
              Instagram {SITE.instagramHandleAlt}
            </a>
          </div>

          <div className="footer-col">
            <h2 className="footer-title">Hours</h2>
            <div className="footer-hours">
              {SITE.hours.map((entry) => (
                <p key={entry.days}>
                  <span>{entry.days}</span>
                  {entry.time}
                </p>
              ))}
            </div>
            <Link href={bookHref} className="footer-link footer-link--rose">
              Book first class <ArrowRight width={16} height={16} />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 In The Pink. All rights reserved.</p>
          <p className="footer-concept">Private concept demo · Not an official booking system.</p>
        </div>
      </div>
    </footer>
  );
}
