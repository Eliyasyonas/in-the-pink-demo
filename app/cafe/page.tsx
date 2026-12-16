import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  ArrowUpRight,
  ClockIcon,
  MailIcon,
  PinIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { CAFE_FAVOURITES } from "@/lib/cafe";
import { orderUrl, priceLabel } from "@/lib/menu";
import { SITE, WA } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cafe",
  description:
    "Matcha, breakfast bowls and something sweet at the In The Pink cafe in Dubai Hills. Walk-ins welcome — no class booking needed.",
};

export default function CafePage() {
  return (
    <>
      <Nav light />
      <main id="main-content">
        <section className="page-hero page-hero--cafe" aria-labelledby="cafe-hero-title">
          <div className="page-hero__media">
            <Image
              src="/images/cafe-interior.jpg"
              alt="Blush cafe interior with marble tables, pink chairs and an olive tree"
              fill
              priority
              sizes="100vw"
              className="page-hero__img"
            />
          </div>
          <div className="page-hero__scrim" aria-hidden="true" />

          <div className="page-hero__inner">
            <div className="wrap">
              <div className="page-hero__copy">
                <span className="eyebrow eyebrow--light">The cafe · Dubai Hills</span>
                <h1 id="cafe-hero-title">
                  A haven for crafted drinks and <em>wholesome food.</em>
                </h1>
                <p className="page-hero__line">
                  Carefully made drinks, beautiful plates and a little something sweet. Walk-ins
                  welcome — no class booking needed.
                </p>
                <div className="page-hero__actions">
                  <Link href="/menu" className="btn btn-primary">
                    View the menu
                    <ArrowRight />
                  </Link>
                  <a
                    href={WA.cafe}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-light"
                  >
                    Ask on WhatsApp
                    <ArrowUpRight />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section theme-peach" id="favourites" aria-labelledby="favourites-title">
          <div className="wrap">
            <div className="split-head">
              <div>
                <span className="eyebrow">Cafe favourites</span>
                <h2 id="favourites-title">
                  Four good <em>things.</em>
                </h2>
              </div>
              <div className="split-head__aside">
                <p className="lede">
                  A short taste of the counter. The full menu — with every item ready to order on
                  WhatsApp — lives on the menu page.
                </p>
              </div>
            </div>

            <ul className="menu-grid menu-grid--cafe" role="list">
              {CAFE_FAVOURITES.map((item) => (
                <li key={item.name} className="dish">
                  <div className="dish__media">
                    {item.image ? (
                      <Image
                        src={`/images/menu/${item.image}`}
                        alt={`${item.name} at In The Pink Cafe`}
                        fill
                        sizes="(max-width: 599px) 92vw, (max-width: 1099px) 45vw, 290px"
                        className="dish__img"
                      />
                    ) : (
                      <div
                        className="dish__ph"
                        role="img"
                        aria-label={`${item.name} — photo coming soon`}
                      >
                        <span aria-hidden="true">{item.name.charAt(0)}</span>
                      </div>
                    )}
                  </div>

                  <div className="dish__body">
                    <div className="dish__row">
                      <h3 className="dish__name">{item.name}</h3>
                      <span className={`dish__price${item.price ? "" : " dish__price--ask"}`}>
                        {priceLabel(item)}
                      </span>
                    </div>
                    <a
                      href={orderUrl(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary dish__order"
                      aria-label={`Order ${item.name} on WhatsApp`}
                    >
                      Order
                      <ArrowUpRight />
                    </a>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cafe-favourites__foot">
              <p>
                Walk-ins welcome, no class booking needed. Ask at the counter, or send your order
                ahead on WhatsApp.
              </p>
              <div className="cafe-favourites__actions">
                <Link href="/menu" className="btn btn-primary">
                  View the full menu
                  <ArrowRight />
                </Link>
                <a
                  href={WA.cafe}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Ask a cafe question
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section theme-ivory" id="visit" aria-labelledby="cafe-visit-title">
          <div className="wrap visit-info">
            <div className="visit-info__intro">
              <span className="eyebrow">Visit the cafe</span>
              <h2 id="cafe-visit-title">
                Stay for <em>a little.</em>
              </h2>
              <p className="lede">
                Park Heights Square 1, Dubai Hills Estate. The cafe shares its address with the
                studio and spa — easy to pair with a class or treatment.
              </p>
            </div>

            <div className="visit-info__side">
              <div className="visit-details">
                <div className="visit-detail">
                  <span className="visit-detail__label">
                    <PinIcon />
                    Find us
                  </span>
                  <div className="visit-detail__value">
                    {SITE.addressLine1}
                    <span>{SITE.addressLine2}</span>
                  </div>
                </div>

                <div className="visit-detail">
                  <span className="visit-detail__label">
                    <ClockIcon />
                    Hours
                  </span>
                  <div className="visit-detail__value">
                    {SITE.hours.map((entry) => (
                      <span key={entry.days}>
                        {entry.days} · {entry.time}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="visit-detail">
                  <span className="visit-detail__label">
                    <WhatsAppIcon width={16} height={16} />
                    WhatsApp
                  </span>
                  <div className="visit-detail__value">
                    <a href={WA.cafe} target="_blank" rel="noopener noreferrer">
                      Ask us anything on WhatsApp
                    </a>
                    <span>{SITE.phoneDisplay}</span>
                  </div>
                </div>

                <div className="visit-detail">
                  <span className="visit-detail__label">
                    <MailIcon />
                    Email
                  </span>
                  <div className="visit-detail__value">
                    <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  </div>
                </div>

                <div className="visit-detail">
                  <span className="visit-detail__label">Parking</span>
                  <div className="visit-detail__value">
                    <a href={WA.parking} target="_blank" rel="noopener noreferrer">
                      Message us on WhatsApp
                    </a>
                    <span>Yango Taxi drop-off welcome</span>
                  </div>
                </div>
              </div>

              <div className="visit-info__actions">
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Get directions
                  <ArrowUpRight />
                </a>
                <a
                  href={WA.cafe}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="closing-band theme-blush" aria-labelledby="cafe-next-title">
          <div className="wrap closing-band__inner">
            <div>
              <span className="eyebrow">A class, perhaps?</span>
              <h2 id="cafe-next-title">
                Move, then <em>stay.</em>
              </h2>
            </div>
            <div className="closing-band__copy">
              <p>
                The studio is at the same address. See the sample week or book a first trial for AED
                90.
              </p>
              <div className="closing-band__actions">
                <Link href="/classes#timetable" className="btn btn-outline">
                  See the timetable
                </Link>
                <Link href="/spa#treatments" className="text-link">
                  See spa treatments
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
