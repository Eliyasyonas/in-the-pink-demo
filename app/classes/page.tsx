import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SessionList from "@/components/SessionList";
import BookingForm from "@/components/BookingForm";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { CLASS_STYLES, SAMPLE_WEEK, TIMETABLE_NOTE } from "@/lib/timetable";
import {
  FIRST_TRIAL,
  PACKAGE_GROUPS,
  PACKAGE_POLICY,
  PRIVILEE_NOTE,
  packageCta,
  packagesInGroup,
  priceLabel,
} from "@/lib/packages";
import { WA } from "@/lib/site";

export const metadata: Metadata = {
  title: "Classes",
  description:
    "Ladies-only Pilates, barre and stretch classes in Dubai Hills. See the sample week and book your first trial for AED 90.",
};

export default function ClassesPage() {
  return (
    <>
      <Nav light />
      <main id="main-content">
        <section className="page-hero page-hero--classes" aria-labelledby="classes-title">
          <div className="page-hero__media">
            <Image
              src="/images/hero-studio.jpg"
              alt="Sunlit blush-pink Pilates studio with arched doorways, olive trees and wooden reformers"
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
                <span className="eyebrow eyebrow--light">Classes · Dubai Hills</span>
                <h1 id="classes-title">
                  Find your kind of <em>movement.</em>
                </h1>
                <p className="page-hero__line">
                  Exclusive signature classes for women — Pilates, barre and stretch, with unhurried
                  teaching. Your first class is {priceLabel(FIRST_TRIAL)}.
                </p>
                <div className="page-hero__actions">
                  <Link href="/classes?trial=1#book" className="btn btn-primary">
                    Book first class · {priceLabel(FIRST_TRIAL)}
                  </Link>
                  <a href="#timetable" className="btn btn-outline-light">
                    View timetable
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section theme-ivory" id="timetable" aria-labelledby="timetable-title">
          <div className="wrap">
            <div className="split-head">
              <div>
                <span className="eyebrow">Sample timetable</span>
                <h2 id="timetable-title">
                  This week at the <em>studio.</em>
                </h2>
              </div>
              <div className="split-head__aside">
                <p className="lede">
                  Pick a time that suits you. Every row books straight into the form below, where we
                  confirm the live time together.
                </p>
              </div>
            </div>

            <SessionList sessions={SAMPLE_WEEK} showLength />
            <p className="tt-note">{TIMETABLE_NOTE}</p>
          </div>
        </section>

        <section
          className="packages packages--page section theme-ivory"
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
                <p className="lede">
                  Trial classes, class credits, unlimited memberships and slow retreat days.
                </p>
              </div>
            </div>

            <div className="pkg-groups">
              {PACKAGE_GROUPS.map((group, groupIndex) => (
                <div className="pkg-group" key={group.id}>
                  <div className="pkg-group__head">
                    <div className="pkg-group__title">
                      <span className="pkg-group__index">
                        {String(groupIndex + 1).padStart(2, "0")}
                      </span>
                      <h3>{group.name}</h3>
                    </div>
                    <p>{group.line}</p>
                  </div>

                  <ul className="pkg-grid pkg-grid--group" role="list">
                    {packagesInGroup(group.id).map((item) => (
                      <li className="pkg-card pkg-card--compact" key={item.id}>
                        <h4 className="pkg-card__name">{item.name}</h4>
                        <p className="pkg-card__price">
                          <span className="pkg-card__cur">AED</span> {item.price}
                        </p>
                        <p className="pkg-card__line">{item.line}</p>
                        <Link
                          href={`/classes?package=${item.id}#book`}
                          className="btn btn-primary pkg-card__btn"
                        >
                          {packageCta(item)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="pkg-notes">
              <p className="pkg-policy">{PACKAGE_POLICY.join(" ")}</p>
              <p className="pkg-note">{PRIVILEE_NOTE}</p>
            </div>
          </div>
        </section>

        <section className="styles section theme-blush" id="styles" aria-labelledby="styles-title">
          <div className="wrap">
            <div className="split-head">
              <div>
                <span className="eyebrow">Class styles</span>
                <h2 id="styles-title">
                  A little of <em>everything.</em>
                </h2>
              </div>
              <div className="split-head__aside">
                <p className="lede">
                  Pilates at the centre, with barre, stretch and a few warmer classes in the mix.
                  Tell your instructor it&rsquo;s your first visit and they&rsquo;ll help you settle
                  in.
                </p>
              </div>
            </div>

            <div className="styles-list">
              {CLASS_STYLES.map((style, index) => (
                <div className="style-item" key={style.name}>
                  <span className="style-num">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{style.name}</h3>
                    <p>{style.line}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="booking section theme-ivory" id="book" aria-labelledby="book-title">
          <div className="wrap booking-grid">
            <div className="booking-intro">
              <span className="eyebrow">Book a class</span>
              <h2 id="book-title">
                Your first class, <em>sorted.</em>
              </h2>
              <p className="lede">
                Tell us who you are and when you&rsquo;d like to come. We&rsquo;ll open WhatsApp with
                your details ready to send, then confirm the live time with you.
              </p>

              <a
                href={WA.question}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Just have a question? Message us
                <ArrowUpRight />
              </a>
            </div>

            <div className="booking-form-wrap">
              <Suspense fallback={<div className="booking-loading">Loading booking form…</div>}>
                <BookingForm />
              </Suspense>
            </div>
          </div>
        </section>

        <section className="closing-band theme-blush" aria-labelledby="classes-next-title">
          <div className="wrap closing-band__inner">
            <div>
              <span className="eyebrow">After class</span>
              <h2 id="classes-next-title">
                Stay for a <em>little.</em>
              </h2>
            </div>
            <div className="closing-band__copy">
              <p>
                Matcha and breakfast bowls in the cafe, or a quiet hour in the spa. All at the same
                address.
              </p>
              <div className="closing-band__actions">
                <Link href="/cafe" className="btn btn-outline">
                  Visit the cafe
                </Link>
                <Link href="/spa#treatments" className="text-link">
                  See spa treatments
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
