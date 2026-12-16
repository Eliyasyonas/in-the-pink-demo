import type { Metadata } from "next";
import { Suspense } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BookingFlow from "@/components/BookingFlow";

export const metadata: Metadata = {
  title: "Book",
  description:
    "Book a class, spa visit, cafe table or event at In The Pink in Dubai Hills. Pick a box, choose a time, share your details and confirm on WhatsApp.",
};

export default function BookPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <section className="book-hero" aria-labelledby="book-title">
          <div className="wrap">
            <span className="eyebrow">Booking · Dubai Hills</span>
            <h1 id="book-title">
              Book your <em>moment.</em>
            </h1>
            <p className="book-hero__line">Three quick steps. Confirmed on WhatsApp.</p>
          </div>
        </section>

        <Suspense
          fallback={
            <div className="wrap">
              <div className="booking-loading">Loading booking…</div>
            </div>
          }
        >
          <BookingFlow />
        </Suspense>
      </main>
      <Footer bookHref="/book" />
    </>
  );
}
