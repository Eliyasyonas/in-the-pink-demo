"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { SAMPLE_WEEK } from "@/lib/timetable";
import { whatsappUrl } from "@/lib/site";
import {
  FIRST_TRIAL,
  getPackage,
  packageOptionLabel,
  priceLabel,
  type BookingType,
} from "@/lib/packages";
import { ArrowRight, ArrowUpRight, WhatsAppIcon } from "./Icons";

type Step = 1 | 2 | 3;

const TYPES: {
  id: BookingType;
  label: string;
  line: string;
  image: string;
  alt: string;
  hint: string;
}[] = [
  {
    id: "classes",
    label: "Classes",
    line: "Pilates, barre and strength.",
    image: "/images/door-move.jpg",
    alt: "Woman in dusty-rose activewear stretching in a sunlit arched studio",
    hint: "Pick a time from the sample week.",
  },
  {
    id: "spa",
    label: "Spa",
    line: "Massage and face rituals.",
    image: "/images/door-restore.jpg",
    alt: "Blush spa towels stacked with a pink flower beside a warm window",
    hint: "Pick a day and time. We confirm your treatment on WhatsApp.",
  },
  {
    id: "cafe",
    label: "Cafe",
    line: "A table for matcha and plates.",
    image: "/images/door-nourish.jpg",
    alt: "Ceramic cup of matcha latte beside a bowl of granola and berries",
    hint: "Pick a day and time for your table. Walk-ins are always welcome.",
  },
  {
    id: "events",
    label: "Events",
    line: "Gatherings for local women.",
    image: "/images/door-connect.jpg",
    alt: "Women laughing together over iced drinks in a bright blush cafe",
    hint: "Pick a time that could work. New gatherings are announced on WhatsApp.",
  },
];

const DAYS = [
  { short: "Mon", long: "Monday" },
  { short: "Tue", long: "Tuesday" },
  { short: "Wed", long: "Wednesday" },
  { short: "Thu", long: "Thursday" },
  { short: "Fri", long: "Friday" },
  { short: "Sat", long: "Saturday" },
  { short: "Sun", long: "Sunday" },
];

const TIMES = ["09:00", "11:00", "13:00", "15:00", "17:00", "19:00"];

const STEP_LABELS = ["Choose", "Time", "Details"];

const TYPE_INTROS: Record<BookingType, string> = {
  classes: "Hi In The Pink, I'd like to book a class.",
  spa: "Hi In The Pink, I'd like to book a spa visit.",
  cafe: "Hi In The Pink, I'd like to book a table at the cafe.",
  events: "Hi In The Pink, I'd like to join an event or gathering.",
};

function packageFits(type: BookingType, packageId: string) {
  const item = getPackage(packageId);
  if (!item) return false;
  if (type === "classes") return item.group !== "retreats";
  if (type === "spa") return item.group === "retreats";
  return false;
}

function BookingFlowInner({
  initialType,
  initialPackage,
}: {
  initialType: BookingType | null;
  initialPackage: string;
}) {
  const topRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<Step>(initialType ? 2 : 1);
  const [type, setType] = useState<BookingType | null>(initialType);
  const [packageId, setPackageId] = useState(() => {
    if (initialPackage && packageFits(initialType ?? "classes", initialPackage)) {
      return initialPackage;
    }
    return initialType === "classes" ? FIRST_TRIAL.id : "";
  });
  const [sessionKey, setSessionKey] = useState("");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState<{ url: string; summary: string } | null>(null);

  const activeType = type ? TYPES.find((item) => item.id === type) : undefined;
  const packageDef = packageId ? getPackage(packageId) : undefined;
  const session =
    sessionKey && sessionKey !== "flexible"
      ? SAMPLE_WEEK.find((item) => item.key === sessionKey)
      : undefined;

  const canContinue =
    type === "classes" ? sessionKey !== "" : day !== "" && time !== "";

  const dayLong = DAYS.find((item) => item.short === day)?.long ?? day;

  const whenLong =
    type === "classes"
      ? sessionKey === "flexible"
        ? "Flexible — first available time"
        : session
          ? `${session.day} ${session.time} — ${session.className} with ${session.instructor}`
          : ""
      : `${dayLong} · ${time}`;

  const whenShort =
    type === "classes"
      ? sessionKey === "flexible"
        ? "Flexible time"
        : session
          ? `${session.day} ${session.time}`
          : ""
      : `${day} · ${time}`;

  function scrollTop() {
    const node = topRef.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  function resetPicks() {
    setSessionKey("");
    setDay("");
    setTime("");
    setSent(null);
  }

  function chooseType(next: BookingType) {
    let nextPackage = "";
    if (next === "classes") {
      nextPackage = packageFits("classes", packageId) ? packageId : FIRST_TRIAL.id;
    } else if (next === "spa") {
      nextPackage = packageFits("spa", packageId) ? packageId : "";
    }
    setType(next);
    setPackageId(nextPackage);
    resetPicks();
    setStep(2);
    scrollTop();
  }

  function quickTrial() {
    setType("classes");
    setPackageId(FIRST_TRIAL.id);
    resetPicks();
    setStep(2);
    scrollTop();
  }

  function backTo(previous: Step) {
    setStep(previous);
    scrollTop();
  }

  function goToDetails() {
    if (!canContinue) return;
    setSent(null);
    setStep(3);
    scrollTop();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!type || !activeType || !whenLong) return;

    const lines = [
      TYPE_INTROS[type],
      "",
      `Name: ${name.trim()}`,
      `Mobile: ${phone.trim()}`,
      `Booking: ${activeType.label}`,
      `When: ${whenLong}`,
    ];
    if (packageDef) lines.push(`Package: ${packageOptionLabel(packageDef)}`);
    if (note.trim()) lines.push(`Note: ${note.trim()}`);
    lines.push("", "Please confirm my booking.");

    const url = whatsappUrl(lines.join("\n"));
    setSent({ url, summary: `${activeType.label} · ${whenShort}` });
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="book-flow" ref={topRef}>
      <div className="wrap">
        <ol className="book-steps" aria-label="Booking steps">
          {STEP_LABELS.map((label, index) => {
            const num = (index + 1) as Step;
            const state = step === num ? " is-active" : step > num ? " is-done" : "";
            return (
              <li
                key={label}
                className={`book-steps__item${state}`}
                aria-current={step === num ? "step" : undefined}
              >
                <span className="book-steps__num">{String(num).padStart(2, "0")}</span>
                <span className="book-steps__label">{label}</span>
              </li>
            );
          })}
        </ol>

        {step === 1 && (
          <section className="book-step" aria-labelledby="book-step-title">
            <div className="book-step__head">
              <span className="eyebrow">Step 01 · Choose</span>
              <h2 id="book-step-title">
                What would you like to <em>book?</em>
              </h2>
            </div>

            <ul className="book-types" role="list">
              {TYPES.map((item, index) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="book-type"
                    onClick={() => chooseType(item.id)}
                    aria-label={`${item.label}: ${item.line} Choose`}
                  >
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(max-width: 599px) 100vw, (max-width: 1099px) 50vw, 25vw"
                      className="book-type__img"
                    />
                    <span className="book-type__scrim" aria-hidden="true" />
                    <span className="book-type__body">
                      <span className="book-type__num">{String(index + 1).padStart(2, "0")}</span>
                      <span className="book-type__name">{item.label}</span>
                      <span className="book-type__line">{item.line}</span>
                      <span className="book-type__go">
                        Choose
                        <ArrowRight width={16} height={16} />
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {step === 2 && activeType && (
          <section className="book-step" aria-labelledby="book-time-title">
            <div className="book-step__head">
              <span className="eyebrow">Step 02 · Time</span>
              <h2 id="book-time-title">
                When suits <em>you?</em>
              </h2>
              <p className="book-step__hint">{activeType.hint}</p>
            </div>

            <div className="book-picked">
              <span className="book-picked__main">
                <strong>{activeType.label}</strong>
                {packageDef ? ` · ${packageOptionLabel(packageDef)}` : ` · ${activeType.line}`}
              </span>
              <button type="button" className="text-link" onClick={() => backTo(1)}>
                Change
              </button>
            </div>

            {type === "classes" ? (
              <div className="book-slots" role="group" aria-label="Choose a class time">
                {SAMPLE_WEEK.map((item) => {
                  const selected = sessionKey === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      className={`book-slot${selected ? " is-selected" : ""}`}
                      aria-pressed={selected}
                      onClick={() => setSessionKey(item.key)}
                    >
                      <span className="book-slot__when">
                        <span className="book-slot__day">{item.day}</span>
                        <span className="book-slot__time">{item.time}</span>
                      </span>
                      <span className="book-slot__what">
                        <span className="book-slot__class">{item.className}</span>
                        <span className="book-slot__meta">
                          with {item.instructor} · {item.duration}
                        </span>
                      </span>
                      <span className="book-slot__dot" aria-hidden="true" />
                    </button>
                  );
                })}

                <button
                  type="button"
                  className={`book-slot book-slot--flex${sessionKey === "flexible" ? " is-selected" : ""}`}
                  aria-pressed={sessionKey === "flexible"}
                  onClick={() => setSessionKey("flexible")}
                >
                  <span className="book-slot__when">
                    <span className="book-slot__day">Any day</span>
                    <span className="book-slot__time">Flexible</span>
                  </span>
                  <span className="book-slot__what">
                    <span className="book-slot__class">First available time</span>
                    <span className="book-slot__meta">We&rsquo;ll suggest the next class that fits</span>
                  </span>
                  <span className="book-slot__dot" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className="book-picks">
                <div className="book-pick">
                  <h3 className="book-pick__title">Which day?</h3>
                  <div className="book-chips" role="group" aria-label="Choose a day">
                    {DAYS.map((item) => (
                      <button
                        key={item.short}
                        type="button"
                        className={`book-chip${day === item.short ? " is-selected" : ""}`}
                        aria-pressed={day === item.short}
                        aria-label={item.long}
                        onClick={() => setDay(item.short)}
                      >
                        {item.short}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="book-pick">
                  <h3 className="book-pick__title">What time?</h3>
                  <div className="book-chips" role="group" aria-label="Choose a time">
                    {TIMES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className={`book-chip${time === item ? " is-selected" : ""}`}
                        aria-pressed={time === item}
                        onClick={() => setTime(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="book-actions">
              <button type="button" className="btn btn-outline" onClick={() => backTo(1)}>
                Back
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={goToDetails}
                disabled={!canContinue}
              >
                Continue
                <ArrowRight />
              </button>
            </div>
          </section>
        )}

        {step === 3 && activeType && (
          <section className="book-step" aria-labelledby="book-details-title">
            <div className="book-step__head">
              <span className="eyebrow">Step 03 · Details</span>
              <h2 id="book-details-title">
                Almost <em>there.</em>
              </h2>
            </div>

            <div className="book-review">
              <dl className="book-review__list">
                <div>
                  <dt>Booking</dt>
                  <dd>{activeType.label}</dd>
                </div>
                <div>
                  <dt>When</dt>
                  <dd>{whenLong}</dd>
                </div>
                {packageDef && (
                  <div>
                    <dt>Package</dt>
                    <dd>{packageOptionLabel(packageDef)}</dd>
                  </div>
                )}
              </dl>
              <button type="button" className="text-link" onClick={() => backTo(2)}>
                Change time
              </button>
            </div>

            <form id="book-flow-form" className="booking-form" onSubmit={handleSubmit}>
              <div className="booking-form__grid">
                <label className="field">
                  <span>Your name</span>
                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    autoComplete="name"
                    placeholder="First and last name"
                    required
                    maxLength={80}
                  />
                </label>

                <label className="field">
                  <span>Mobile number</span>
                  <input
                    type="tel"
                    name="phone"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+971 ..."
                    required
                    maxLength={30}
                  />
                </label>

                <label className="field field--full">
                  <span>
                    Anything we should know? <em>(optional)</em>
                  </span>
                  <textarea
                    name="note"
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    rows={3}
                    placeholder="First visit, preferred instructor, questions..."
                    maxLength={400}
                  />
                </label>
              </div>

              <div className="booking-form__submit">
                <button type="submit" className="btn btn-primary btn-wide">
                  <WhatsAppIcon />
                  Confirm booking
                </button>
                <p className="form-note">
                  This opens WhatsApp with your details filled in. Your booking is confirmed once
                  we reply.
                </p>
              </div>

              {sent && (
                <div className="form-success" role="status">
                  <p>
                    WhatsApp is opening with your booking request: <strong>{sent.summary}</strong>.
                  </p>
                  <a
                    href={sent.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    If it didn&apos;t open, tap here
                    <ArrowUpRight />
                  </a>
                </div>
              )}
            </form>
          </section>
        )}
      </div>

      <nav className="mobile-bar book-bar" aria-label="Booking actions">
        {step === 1 && (
          <button
            type="button"
            className="mobile-bar__item mobile-bar__item--primary"
            onClick={quickTrial}
          >
            Book First Trial · {priceLabel(FIRST_TRIAL)}
          </button>
        )}
        {step === 2 && (
          <button
            type="button"
            className="mobile-bar__item mobile-bar__item--primary"
            onClick={goToDetails}
            disabled={!canContinue}
          >
            Continue
            <ArrowRight width={16} height={16} />
          </button>
        )}
        {step === 3 && (
          <button
            type="submit"
            form="book-flow-form"
            className="mobile-bar__item mobile-bar__item--primary"
          >
            <WhatsAppIcon width={16} height={16} />
            Confirm booking
          </button>
        )}
      </nav>
    </div>
  );
}

export default function BookingFlow() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type") ?? "";
  const packageParam = searchParams.get("package") ?? "";
  const initialType = TYPES.some((item) => item.id === typeParam)
    ? (typeParam as BookingType)
    : null;

  return (
    <BookingFlowInner
      key={`${initialType ?? "none"}|${packageParam}`}
      initialType={initialType}
      initialPackage={packageParam}
    />
  );
}
