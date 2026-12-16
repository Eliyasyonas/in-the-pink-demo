import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FeelingFinder from "@/components/FeelingFinder";
import SessionList from "@/components/SessionList";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { CAFE_MOMENT } from "@/lib/cafe";
import {
  FIRST_TRIAL,
  HOME_PACKAGES,
  PACKAGE_POLICY,
  priceLabel,
} from "@/lib/packages";
import { SITE } from "@/lib/site";
import { HOME_SPA_GROUPS } from "@/lib/spa";
import { HOME_PREVIEW, TIMETABLE_NOTE } from "@/lib/timetable";

export const metadata: Metadata = {
  title: "In The Pink — Your pink sanctuary in Dubai Hills",
  description:
    "Your premier ladies-only wellness destination in Dubai Hills. Pilates, spa and cafe in one address. Your first class is AED 90.",
};

const HERO_ALT =
  "Woman in cream activewear holding a Pilates pose on a blue mat in the desert under a wide open sky";

const heroDesktop = getImageProps({
  alt: HERO_ALT,
  src: "/images/hero-desert-wide.jpg",
  width: 1792,
  height: 1024,
  sizes: "100vw",
  quality: 82,
  loading: "eager",
  fetchPriority: "high",
});

const heroMobile = getImageProps({
  alt: HERO_ALT,
  src: "/images/hero-desert-mobile.jpg",
  width: 1024,
  height: 1792,
  sizes: "100vw",
  quality: 82,
  loading: "eager",
  fetchPriority: "high",
});

const DOORS = [
  {
    num: "01",
    word: "MOVE",
    line: "Pilates, barre and strength.",
    action: "Explore classes",
    href: "/classes",
    image: "/images/door-move.jpg",
    alt: "Woman in dusty-rose activewear stretching in a sunlit arched studio",
  },
  {
    num: "02",
    word: "NOURISH",
    line: "Matcha, breakfast and good things.",
    action: "Visit the cafe",
    href: "/cafe",
    image: "/images/door-nourish.jpg",
    alt: "Ceramic cup of matcha latte beside a bowl of granola and berries",
  },
  {
    num: "03",
    word: "RESTORE",
    line: "Massage, facials and quiet time.",
    action: "See spa rituals",
    href: "/spa",
    image: "/images/door-restore.jpg",
    alt: "Blush spa towels stacked with a pink flower beside a warm window",
  },
  {
    num: "04",
    word: "CONNECT",
    line: "A circle of women who get it.",
    action: "Find your people",
    href: "/#experiences",
    image: "/images/door-connect.jpg",
    alt: "Women laughing together over iced drinks in a bright blush cafe",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Choose your class",
    line: "Browse the sample timetable and pick a time that suits you.",
  },
  {
    num: "02",
    title: "Book your trial",
    line: "Pick a time and share your details. We confirm on WhatsApp.",
  },
  {
    num: "03",
    title: "Come as you are",
    line: "Arrive ten minutes early. We'll show you around and settle you in.",
  },
];

export default function HomePage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <section className="home-hero" aria-labelledby="hero-title">
          <div className="home-hero__media">
            <picture>
              <source media="(max-width: 899px)" srcSet={heroMobile.props.srcSet} sizes="100vw" />
              <img {...heroDesktop.props} alt={HERO_ALT} className="home-hero__img" />
            </picture>
          </div>
          <div className="home-hero__scrim" aria-hidden="true" />

          <div className="home-hero__inner">
            <div className="wrap">
              <div className="home-hero__copy">
                <span className="eyebrow hero-eyebrow">Ladies-only wellness · Dubai Hills</span>
                <h1 id="hero-title" className="hero-title">
                  <span>More than fitness.</span>
                  <span>
                    <em>It is your lifestyle.</em>
                  </span>
                </h1>
                <p className="hero-line">Pilates, spa and cafe in one beautiful address.</p>
                <div className="hero-actions">
                  <Link href="/book" className="btn btn-primary hero-btn">
                    <span>Book first class</span>
                    <span className="hero-btn__sep" aria-hidden="true">
                      ·
                    </span>
                    <span>{priceLabel(FIRST_TRIAL)}</span>
                  </Link>
                  <Link href="#doors" className="btn btn-outline hero-btn-secondary">
                    Learn more
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="doors" id="doors" aria-label="Four ways to feel like you">
          <div className="wrap">
            <div className="doors-grid">
              {DOORS.map((door) => (
                <Link
                  key={door.word}
                  href={door.href}
                  className="door-card"
                  aria-label={`${door.word}: ${door.line} ${door.action}`}
                >
                  <Image
                    src={door.image}
                    alt={door.alt}
                    fill
                    sizes="(max-width: 899px) 50vw, 25vw"
                    className="door-card__img"
                  />
                  <span className="door-card__content">
                    <span className="door-num">{door.num}</span>
                    <span className="door-word">{door.word}</span>
                    <span className="door-line">{door.line}</span>
                    <span className="door-action">
                      {door.action}
                      <ArrowRight width={16} height={16} />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="feel section theme-blush" id="experiences" aria-labelledby="feel-title">
          <div className="wrap">
            <div className="feel__head">
              <span className="eyebrow">The feeling finder</span>
              <h2 id="feel-title">
                How would you like to <em>feel</em> today?
              </h2>
              <p className="feel__line">Choose a feeling. We&rsquo;ll point you to the right door.</p>
            </div>
            <FeelingFinder />
          </div>
        </section>

        <section
          className="packages packages--home section theme-blush"
          id="packages"
          aria-labelledby="packages-title"
        >
          <div className="wrap">
            <div className="split-head">
              <div>
                <span className="eyebrow">Packages</span>
                <h2 id="packages-title">
                  Simple ways to <em>begin.</em>
                </h2>
              </div>
              <div className="split-head__aside">
                <p className="lede">Start with one class, or settle into your rhythm.</p>
              </div>
            </div>

            <ul className="pkg-grid pkg-grid--home" role="list">
              {HOME_PACKAGES.map((item, index) => (
                <li className="pkg-card" key={item.id}>
                  <span className="pkg-card__num">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="pkg-card__name">{item.name}</h3>
                  <p className="pkg-card__price">
                    {item.from && <span className="pkg-card__from">from</span>}
                    <span className="pkg-card__cur">AED</span> {item.price}
                  </p>
                  <p className="pkg-card__line">{item.line}</p>
                  <Link href={item.href} className="btn btn-primary pkg-card__btn">
                    {item.cta}
                    <ArrowRight />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pkg-notes pkg-notes--home">
              <p className="pkg-policy">{PACKAGE_POLICY.join(" ")}</p>
            </div>
          </div>
        </section>

        <section className="tt-preview section theme-ivory" id="timetable" aria-labelledby="tt-title">
          <div className="wrap">
            <div className="split-head">
              <div>
                <span className="eyebrow">Sample timetable</span>
                <h2 id="tt-title">
                  Find your kind of <em>movement.</em>
                </h2>
              </div>
              <div className="split-head__aside">
                <p className="lede">
                  A sample week of signature classes for women. Pick a time and we&rsquo;ll take it
                  from there.
                </p>
                <Link href="/classes#timetable" className="btn btn-primary split-head__cta">
                  View timetable
                  <ArrowRight />
                </Link>
              </div>
            </div>

            <SessionList sessions={HOME_PREVIEW} />
            <p className="tt-note">{TIMETABLE_NOTE}</p>
          </div>
        </section>

        <section className="cafe-moment section theme-peach" aria-labelledby="cafe-title">
          <div className="wrap split">
            <div className="split__media">
              <Image
                src="/images/cafe-table.jpg"
                alt="Matcha latte, berry granola bowl, pink iced drink and almond croissant on a pale stone table"
                fill
                sizes="(max-width: 860px) 100vw, 50vw"
                className="split__img"
              />
            </div>
            <div className="split__copy">
              <span className="eyebrow">The cafe</span>
              <h2 id="cafe-title">
                A haven for crafted drinks and <em>wholesome food.</em>
              </h2>
              <p className="lede">
                Carefully made drinks and beautiful plates, for slow mornings and post-class
                catch-ups.
              </p>

              <div className="menu-list">
                {CAFE_MOMENT.map((entry, index) => (
                  <div className="menu-item" key={entry.item.name}>
                    <span className="menu-item__num">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="menu-item__name">{entry.item.name}</h3>
                      <p className="menu-item__line">{entry.line}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="split__actions">
                <Link href="/menu" className="btn btn-primary">
                  Explore the menu
                  <ArrowRight />
                </Link>
                <Link href="/cafe" className="text-link">
                  About the cafe
                  <ArrowRight />
                </Link>
              </div>
              <p className="split__note">Walk-ins welcome. No class booking needed.</p>
            </div>
          </div>
        </section>

        <section className="spa-moment section theme-blush" aria-labelledby="spa-title">
          <div className="wrap split split--reverse">
            <div className="split__copy">
              <span className="eyebrow">The spa</span>
              <h2 id="spa-title">
                Make room for <em>restoration.</em>
              </h2>
              <p className="lede">
                Massage and face rituals in a quiet, ladies-only room. Unhurried and entirely
                yours.
              </p>

              <div className="spa-select">
                {HOME_SPA_GROUPS.map((group) => (
                  <div className="spa-select__group" key={group.name}>
                    <h3 className="spa-select__name">{group.name}</h3>
                    <div>
                      {group.items.map((item) => (
                        <div className="spa-select__row" key={item.name}>
                          <span className="spa-select__item">
                            {item.name}
                            <span>{item.duration}</span>
                          </span>
                          <span className="spa-select__price">{item.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="split__actions">
                <Link href="/book?type=spa" className="btn btn-primary">
                  Book a massage
                  <ArrowRight />
                </Link>
                <Link href="/spa#treatments" className="text-link">
                  Explore the spa
                  <ArrowRight />
                </Link>
              </div>
              <p className="split__note">Appointments are confirmed on WhatsApp.</p>
            </div>

            <div className="split__media">
              <Image
                src="/images/spa-room.jpg"
                alt="Serene spa treatment room with an ivory linen bed, rolled blush towels and candlelight"
                fill
                sizes="(max-width: 860px) 100vw, 50vw"
                className="split__img"
              />
            </div>
          </div>
        </section>

        <section className="community-moment section theme-peach" aria-labelledby="community-title">
          <div className="wrap split">
            <div className="split__media">
              <Image
                src="/images/community-lake.jpg"
                alt="Two women sitting cross-legged on yoga mats beside a calm lake, mountains behind them"
                fill
                sizes="(max-width: 860px) 100vw, 50vw"
                className="split__img"
              />
            </div>
            <div className="split__copy">
              <span className="eyebrow">Events &amp; community</span>
              <h2 id="community-title">
                Join our <em>community.</em>
              </h2>
              <p className="lede">
                Movement, food, drinks and studio experiences that bring local women together
                across Dubai.
              </p>

              <ul className="event-tags" role="list">
                <li>Move together</li>
                <li>Food &amp; drink</li>
                <li>Studio experiences</li>
              </ul>

              <div className="split__actions">
                <Link href="/book?type=events" className="btn btn-primary">
                  Join our community
                  <ArrowRight />
                </Link>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Follow {SITE.instagramHandleAlt}
                  <ArrowUpRight />
                </a>
              </div>
              <p className="split__note">New gatherings are announced on WhatsApp and Instagram.</p>
            </div>
          </div>
        </section>

        <section className="visit section theme-ivory" id="visit" aria-labelledby="visit-title">
          <div className="wrap">
            <div className="visit__steps-head">
              <span className="eyebrow">Your first visit</span>
              <h2 id="visit-title">
                Three easy <em>steps.</em>
              </h2>
            </div>

            <div className="steps-grid">
              {STEPS.map((step) => (
                <div className="step" key={step.num}>
                  <span className="step__num">{step.num}</span>
                  <h3 className="step__title">{step.title}</h3>
                  <p className="step__line">{step.line}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta" aria-labelledby="final-title">
          <Image
            src="/images/community.jpg"
            alt="Women sharing a laugh together on a blush sofa at In The Pink"
            fill
            sizes="100vw"
            className="final-cta__img"
          />
          <div className="final-cta__scrim" aria-hidden="true" />
          <div className="wrap final-cta__inner">
            <div className="final-cta__copy">
              <span className="eyebrow eyebrow--light">Find us</span>
              <h2 id="final-title">
                Your pink <em>sanctuary</em> awaits.
              </h2>
              <p className="final-cta__address">
                {SITE.addressLine1},
                <br />
                {SITE.addressLine2.split(",")[0]}.
              </p>
              <p className="final-cta__meta">
                Parking: WhatsApp us on {SITE.phoneDisplay}. Yango Taxi drop-off welcome.
              </p>
              <div className="final-cta__actions">
                <Link href="/book" className="btn btn-primary">
                  Book first class · {priceLabel(FIRST_TRIAL)}
                </Link>
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light"
                >
                  Get directions
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer bookHref="/book" />
    </>
  );
}
