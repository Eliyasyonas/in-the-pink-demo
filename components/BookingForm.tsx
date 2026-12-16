"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { SAMPLE_WEEK, type Session } from "@/lib/timetable";
import { whatsappUrl } from "@/lib/site";
import {
  FIRST_TRIAL,
  PACKAGES,
  PACKAGE_GROUPS,
  getPackage,
  packageOptionLabel,
} from "@/lib/packages";
import { ArrowUpRight, WhatsAppIcon } from "./Icons";

const CLASS_NAMES = Array.from(new Set(SAMPLE_WEEK.map((item) => item.className)));

type InitialValues = {
  className: string;
  sessionKey: string;
  packageId: string;
};

function BookingFields({ initial }: { initial: InitialValues }) {
  const [className, setClassName] = useState(initial.className);
  const [sessionKey, setSessionKey] = useState(initial.sessionKey);
  const [packageId, setPackageId] = useState(initial.packageId);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState<{ url: string; summary: string } | null>(null);

  const sessions: Session[] = className
    ? SAMPLE_WEEK.filter((item) => item.className === className)
    : SAMPLE_WEEK;

  function handleClassChange(value: string) {
    setClassName(value);
    setSent(null);

    const nextSessions = value
      ? SAMPLE_WEEK.filter((item) => item.className === value)
      : [];

    if (nextSessions.length === 1) {
      setSessionKey(nextSessions[0].key);
    } else if (sessionKey && !nextSessions.some((item) => item.key === sessionKey)) {
      setSessionKey("");
    }
  }

  function handleSessionChange(value: string) {
    setSessionKey(value);
    setSent(null);
    const match = SAMPLE_WEEK.find((item) => item.key === value);
    if (match) setClassName(match.className);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const chosenPackage = getPackage(packageId) ?? FIRST_TRIAL;

    const lines = [
      "Hi In The Pink, I'd like to book a class.",
      "",
      `Name: ${name.trim()}`,
      `Mobile: ${phone.trim()}`,
      `Package: ${packageOptionLabel(chosenPackage)}`,
      `Class: ${className || "Not sure yet — please help me choose"}`,
      `Preferred session: ${sessionKey || "Any time that works"}`,
    ];
    if (note.trim()) lines.push(`Note: ${note.trim()}`);
    lines.push("", "Please confirm the live time and availability.");

    const url = whatsappUrl(lines.join("\n"));
    setSent({
      url,
      summary: `${packageOptionLabel(chosenPackage)} · ${className || "Class to be confirmed"}`,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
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

        <label className="field">
          <span>Class</span>
          <span className="select-wrap">
            <select
              name="class"
              value={className}
              onChange={(event) => handleClassChange(event.target.value)}
            >
              <option value="">Not sure yet — help me choose</option>
              {CLASS_NAMES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </span>
        </label>

        <label className="field">
          <span>Preferred session</span>
          <span className="select-wrap">
            <select
              name="session"
              value={sessionKey}
              onChange={(event) => handleSessionChange(event.target.value)}
            >
              <option value="">Any time that works</option>
              {sessions.map((item) => (
                <option key={item.key} value={item.key}>
                  {className
                    ? `${item.day} · ${item.time}`
                    : `${item.day} · ${item.time} — ${item.className}`}
                </option>
              ))}
            </select>
          </span>
        </label>

        <label className="field field--full">
          <span>Package</span>
          <span className="select-wrap">
            <select
              name="package"
              value={packageId}
              onChange={(event) => {
                setPackageId(event.target.value);
                setSent(null);
              }}
            >
              {PACKAGE_GROUPS.map((group) => (
                <optgroup key={group.id} label={group.name}>
                  {PACKAGES.filter((item) => item.group === group.id).map((item) => (
                    <option key={item.id} value={item.id}>
                      {packageOptionLabel(item)}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </span>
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
            placeholder="New to Pilates, preferred days, questions..."
            maxLength={400}
          />
        </label>
      </div>

      <div className="booking-form__submit">
        <button type="submit" className="btn btn-primary btn-wide">
          <WhatsAppIcon />
          Send request on WhatsApp
        </button>
        <p className="form-note">
          This opens WhatsApp with your details filled in. Your place is confirmed once we reply.
        </p>
      </div>

      {sent && (
        <div className="form-success" role="status">
          <p>
            WhatsApp is opening with your request: <strong>{sent.summary}</strong>.
          </p>
          <a href={sent.url} target="_blank" rel="noopener noreferrer" className="text-link">
            If it didn&apos;t open, tap here
            <ArrowUpRight />
          </a>
        </div>
      )}
    </form>
  );
}

export default function BookingForm() {
  const searchParams = useSearchParams();
  const classParam = searchParams.get("class") ?? "";
  const timeParam = searchParams.get("time") ?? "";
  const packageParam = searchParams.get("package") ?? "";

  const timeMatch = SAMPLE_WEEK.find((item) => item.key === timeParam);
  let initialClass = "";
  let initialSession = "";

  if (classParam && SAMPLE_WEEK.some((item) => item.className === classParam)) {
    initialClass = classParam;
    if (timeMatch && timeMatch.className === classParam) {
      initialSession = timeMatch.key;
    }
  } else if (timeMatch) {
    initialClass = timeMatch.className;
    initialSession = timeMatch.key;
  }

  const initialPackage = getPackage(packageParam) ? packageParam : FIRST_TRIAL.id;

  return (
    <BookingFields
      key={`${initialClass}|${initialSession}|${initialPackage}`}
      initial={{ className: initialClass, sessionKey: initialSession, packageId: initialPackage }}
    />
  );
}
