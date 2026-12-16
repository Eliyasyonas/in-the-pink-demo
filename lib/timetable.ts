export type Session = {
  key: string;
  day: string;
  time: string;
  className: string;
  instructor: string;
  duration: string;
};

function session(
  day: string,
  time: string,
  className: string,
  instructor: string,
  duration = "50 min",
): Session {
  return { key: `${day} ${time}`, day, time, className, instructor, duration };
}

export const SAMPLE_WEEK: Session[] = [
  session("Mon", "08:30", "Pilates All levels", "Iuliia"),
  session("Mon", "18:00", "Barre", "Sanira"),
  session("Tue", "10:00", "ABS x Glutes", "Iuliia"),
  session("Tue", "17:30", "Full Body Stretching", "Sanira"),
  session("Wed", "09:30", "Upper Body Burn", "Kate"),
  session("Wed", "18:30", "Hot Sculpt", "Kate"),
  session("Thu", "09:00", "Pilates All levels", "Iuliia"),
  session("Thu", "17:00", "Hot Pilates", "Tesha"),
  session("Fri", "09:30", "Healthy Back", "Nigina"),
  session("Fri", "17:00", "Barre", "Sanira"),
  session("Sat", "10:00", "Pilates All levels", "Karina"),
  session("Sat", "11:00", "Barbie Abs", "Karina"),
  session("Sun", "09:30", "Hot Pilates", "Kate"),
  session("Sun", "11:00", "Full Body Stretching", "Nigina"),
  session("Sun", "17:30", "Power & Roll", "Nigina", "80 min"),
];

export const HOME_PREVIEW_KEYS = [
  "Mon 08:30",
  "Mon 18:00",
  "Tue 10:00",
  "Tue 17:30",
  "Thu 17:00",
];

export const HOME_PREVIEW: Session[] = HOME_PREVIEW_KEYS.map(
  (key) => SAMPLE_WEEK.find((item) => item.key === key)!,
);

export const TIMETABLE_NOTE =
  "Sample week. Live times and availability are confirmed at booking.";

export function bookHref(item: Pick<Session, "className" | "key">) {
  return `/classes?class=${encodeURIComponent(item.className)}&time=${encodeURIComponent(item.key)}#book`;
}

export const CLASS_STYLES = [
  {
    name: "Pilates All Levels",
    line: "Foundations, flow and control at an unhurried pace.",
  },
  {
    name: "Barre",
    line: "Ballet-inspired conditioning for legs, glutes and posture.",
  },
  {
    name: "Full Body Stretching",
    line: "Long, slow stretches to open you up and reset.",
  },
  {
    name: "Hot Pilates",
    line: "Our Pilates practice in a warm room.",
  },
  {
    name: "Hot Sculpt",
    line: "Low-impact sculpting with light weights and bands.",
  },
  {
    name: "Healthy Back",
    line: "Gentle strength and mobility for the back.",
  },
  {
    name: "Splits",
    line: "Hip mobility and stretching, built up step by step.",
  },
  {
    name: "Power & Roll",
    line: "Strength work followed by self-massage and stretch.",
  },
] as const;
