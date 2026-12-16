import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { ArrowRight, WhatsAppIcon } from "@/components/Icons";
import { SPA_GROUPS, spaBookUrl } from "@/lib/spa";
import { RETREATS, priceLabel, retreatBookUrl } from "@/lib/packages";
import { WA } from "@/lib/site";

export const metadata: Metadata = {
  title: "Spa",
  description:
    "Massage and face rituals in a quiet, ladies-only spa in Dubai Hills. See durations and prices, and book on WhatsApp.",
};

export default function SpaPage() {
  return (
    <>
      <Nav light />
      <main id="main-content">
        <section className="page-hero page-hero--spa" aria-labelledby="spa-hero-title">
          <div className="page-hero__media">
            <Image
              src="/images/spa-room.jpg"
              alt="Serene spa treatment room with an ivory linen bed, rolled blush towels and candlelight"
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
                <span className="eyebrow eyebrow--light">The spa · Dubai Hills</span>
                <h1 id="spa-hero-title">
                  Make room for <em>restoration.</em>
                </h1>
                <p className="page-hero__line">
                  Massage and face rituals in a quiet, ladies-only room in Dubai Hills. Unhurried,
                  and entirely yours.
                </p>
                <div className="page-hero__actions">
                  <a
                    href={WA.spa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Book a massage
                    <WhatsAppIcon />
                  </a>
                  <a href="#treatments" className="btn btn-outline-light">
                    See treatments
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section theme-ivory" id="treatments" aria-labelledby="treatments-title">
          <div className="wrap">
            <div className="split-head">
              <div>
                <span className="eyebrow">The treatment menu</span>
                <h2 id="treatments-title">
                  Choose your kind of <em>quiet.</em>
                </h2>
              </div>
              <div className="split-head__aside">
                <p className="lede">
                  Four simple groups, each with duration and price. Book any treatment on WhatsApp
                  and we&rsquo;ll find a time that suits you.
                </p>
              </div>
            </div>

            <div className="spa-groups">
              {SPA_GROUPS.map((group, groupIndex) => (
                <div className="spa-group" key={group.id}>
                  <div className="spa-group__head">
                    <span className="spa-group__index">
                      {String(groupIndex + 1).padStart(2, "0")}
                    </span>
                    <h3>{group.name}</h3>
                    <p>{group.line}</p>
                  </div>

                  <div className="spa-group__list">
                    {group.treatments.map((treatment) => (
                      <div className="spa-row" key={treatment.name}>
                        <div className="spa-row__info">
                          <h4 className="spa-row__name">{treatment.name}</h4>
                          <p className="spa-row__line">{treatment.line}</p>
                        </div>
                        <div className="spa-row__meta">
                          <span className="spa-duration">{treatment.duration}</span>
                          <span className="spa-price">{treatment.price}</span>
                        </div>
                        <div className="spa-row__action">
                          <a
                            href={spaBookUrl(treatment)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="session-book"
                            aria-label={`Book ${treatment.name} on WhatsApp`}
                          >
                            Book
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="spa-foot">
              <p className="spa-foot__note">
                Menu and prices as published by In The Pink. Times and availability are confirmed on
                WhatsApp.
              </p>
              <a
                href={WA.spa}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Book a treatment
                <WhatsAppIcon />
              </a>
            </div>
          </div>
        </section>

        <section className="retreats-strip theme-blush" aria-labelledby="retreats-title">
          <div className="wrap retreats-strip__inner">
            <div className="retreats-strip__head">
              <span className="eyebrow">Retreats</span>
              <h2 id="retreats-title">
                Slow days, <em>together.</em>
              </h2>
            </div>

            <ul className="retreats-list" role="list">
              {RETREATS.map((item) => (
                <li className="retreat-card" key={item.id}>
                  <div className="retreat-card__copy">
                    <h3 className="retreat-card__name">{item.name}</h3>
                    <p className="retreat-card__line">{item.line}</p>
                  </div>
                  <div className="retreat-card__foot">
                    <span className="retreat-card__price">
                      <span>AED</span> {item.price}
                    </span>
                    <a
                      href={retreatBookUrl(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary retreat-card__btn"
                      aria-label={`Book ${item.name} (${priceLabel(item)}) on WhatsApp`}
                    >
                      Book Retreat
                      <WhatsAppIcon />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="closing-band theme-peach" aria-labelledby="spa-next-title">
          <div className="wrap closing-band__inner">
            <div>
              <span className="eyebrow">After your treatment</span>
              <h2 id="spa-next-title">
                Stay a little <em>longer.</em>
              </h2>
            </div>
            <div className="closing-band__copy">
              <p>
                Come early for matcha in the cafe, or pair your treatment with a class. One address,
                a slower afternoon.
              </p>
              <div className="closing-band__actions">
                <Link href="/cafe" className="btn btn-outline">
                  Visit the cafe
                </Link>
                <Link href="/classes#timetable" className="text-link">
                  See class times
                  <ArrowRight />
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
