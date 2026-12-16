"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "./Icons";
import { FIRST_TRIAL, priceLabel } from "@/lib/packages";
import { SPA_GROUPS } from "@/lib/spa";
import { WA } from "@/lib/site";

const FIRST_TRIAL_LABEL = `Book first trial · ${priceLabel(FIRST_TRIAL)}`;
const CLASS_META = `50-minute classes · First trial ${priceLabel(FIRST_TRIAL)}`;
const MASSAGE_FROM =
  SPA_GROUPS.find((group) => group.id === "unwind")?.treatments[0]?.price ?? "";

type Feeling = {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  line: string;
  meta: string;
  image: string;
  alt: string;
  position: string;
  href: string;
  cta: string;
  secondary?: { label: string; href: string; external?: boolean };
};

const FEELINGS: Feeling[] = [
  {
    id: "strong",
    label: "Strong",
    eyebrow: "01 · Feel strong",
    title: "Pilates, with intention.",
    line: "Pilates, barre and sculpt classes that meet you where you are — controlled, unhurried and entirely yours.",
    meta: CLASS_META,
    image: "/images/door-move.jpg",
    alt: "Woman in dusty-rose activewear stretching in a sunlit arched studio",
    position: "50% 26%",
    href: "/classes#timetable",
    cta: "See class times",
    secondary: { label: FIRST_TRIAL_LABEL, href: "/book?type=classes&package=first-trial" },
  },
  {
    id: "stretched",
    label: "Stretched",
    eyebrow: "02 · Feel stretched",
    title: "Stretch it out.",
    line: "Barre, full-body stretching and mobility work for days when everything feels a little tight.",
    meta: CLASS_META,
    image: "/images/classes-desert.jpg",
    alt: "Woman in ivory activewear practising Pilates on a mat in the desert",
    position: "50% 42%",
    href: "/classes#timetable",
    cta: "Find a stretch class",
    secondary: { label: FIRST_TRIAL_LABEL, href: "/book?type=classes&package=first-trial" },
  },
  {
    id: "restored",
    label: "Restored",
    eyebrow: "03 · Feel restored",
    title: "A quieter hour.",
    line: "Massage, face rituals and warm towels. Arrive tired, leave a little softer.",
    meta: `From 15 minutes · Massages from AED ${MASSAGE_FROM}`,
    image: "/images/door-restore.jpg",
    alt: "Blush spa towels stacked with a pink flower beside a warm window",
    position: "50% 38%",
    href: "/spa#treatments",
    cta: "See spa treatments",
    secondary: { label: "Book a spa time", href: "/book?type=spa" },
  },
  {
    id: "nourished",
    label: "Nourished",
    eyebrow: "04 · Feel nourished",
    title: "Something good, made slowly.",
    line: "Matcha, breakfast bowls and something sweet — for slow mornings and post-class catch-ups.",
    meta: "The cafe · Walk-ins welcome",
    image: "/images/cafe-table.jpg",
    alt: "Matcha latte, berry granola bowl, pink iced drink and almond croissant on a pale stone table",
    position: "22% 50%",
    href: "/cafe",
    cta: "Explore the cafe",
  },
  {
    id: "together",
    label: "Together",
    eyebrow: "05 · Feel together",
    title: "Come as you are.",
    line: "Small classes, easy conversation and a room full of women cheering each other on.",
    meta: "Classes, spa and cafe · One address in Dubai Hills",
    image: "/images/community.jpg",
    alt: "Women sharing a laugh together on a blush sofa at In The Pink",
    position: "32% 35%",
    href: "/classes#timetable",
    cta: "Find your class",
    secondary: { label: "Ask us anything", href: WA.question, external: true },
  },
];

export default function FeelingFinder() {
  const [activeId, setActiveId] = useState(FEELINGS[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = FEELINGS.findIndex((feeling) => feeling.id === activeId);
  const current = FEELINGS[activeIndex] ?? FEELINGS[0];

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();

    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % FEELINGS.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + FEELINGS.length) % FEELINGS.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = FEELINGS.length - 1;

    setActiveId(FEELINGS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div className="finder">
      <div className="feel__tabs" role="tablist" aria-label="How would you like to feel today?">
        {FEELINGS.map((feeling, index) => {
          const selected = feeling.id === activeId;
          return (
            <button
              key={feeling.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`feeling-tab-${feeling.id}`}
              aria-selected={selected}
              aria-controls="feeling-panel"
              tabIndex={selected ? 0 : -1}
              className={`feel-tab${selected ? " is-active" : ""}`}
              onClick={() => setActiveId(feeling.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {feeling.label}
            </button>
          );
        })}
      </div>

      <div
        className="finder-panel"
        id="feeling-panel"
        role="tabpanel"
        aria-labelledby={`feeling-tab-${current.id}`}
      >
        <div className="finder-media" key={`${current.id}-media`}>
          <Image
            src={current.image}
            alt={current.alt}
            fill
            sizes="(max-width: 820px) 100vw, 50vw"
            className="finder-img"
            style={{ objectPosition: current.position }}
          />
        </div>

        <div className="finder-copy" key={`${current.id}-copy`}>
          <span className="eyebrow">{current.eyebrow}</span>
          <h3 className="finder-title">{current.title}</h3>
          <p className="finder-line">{current.line}</p>
          <p className="finder-meta">{current.meta}</p>

          <div className="finder-actions">
            <Link href={current.href} className="btn btn-primary">
              {current.cta}
              <ArrowRight />
            </Link>

            {current.secondary &&
              (current.secondary.external ? (
                <a
                  href={current.secondary.href}
                  className="text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {current.secondary.label}
                  <ArrowUpRight />
                </a>
              ) : (
                <Link href={current.secondary.href} className="text-link">
                  {current.secondary.label}
                  <ArrowRight />
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
