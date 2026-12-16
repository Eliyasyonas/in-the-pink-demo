import Link from "next/link";
import { bookHref, type Session } from "@/lib/timetable";

export default function SessionList({
  sessions,
  showLength = false,
}: {
  sessions: Session[];
  showLength?: boolean;
}) {
  return (
    <div className={`session-list${showLength ? " session-list--full" : ""}`}>
      <div className="session-row session-row--head" aria-hidden="true">
        <span className="session-h session-h--time">Day &amp; time</span>
        <span className="session-h session-h--class">Class</span>
        <span className="session-h session-h--inst">Instructor</span>
        {showLength && <span className="session-h session-h--len">Length</span>}
        <span className="session-h session-h--action">Book</span>
      </div>

      {sessions.map((item) => (
        <div className="session-row" key={item.key}>
          <div className="session-time">
            <span className="session-day">{item.day}</span>
            <span className="session-clock">{item.time}</span>
          </div>

          <div className="session-class">
            <span className="session-name">{item.className}</span>
            <span className="session-sub">
              with {item.instructor}
              {showLength ? ` · ${item.duration}` : ""}
            </span>
          </div>

          <div className="session-inst">{item.instructor}</div>
          {showLength && <div className="session-len">{item.duration}</div>}

          <div className="session-action">
            <Link
              href={bookHref(item)}
              className="session-book"
              aria-label={`Book ${item.className} on ${item.day} at ${item.time}`}
            >
              Book
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
