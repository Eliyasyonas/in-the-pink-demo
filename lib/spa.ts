import { whatsappUrl } from "./site";

export type Treatment = {
  name: string;
  duration: string;
  price: string;
  line: string;
};

export type TreatmentGroup = {
  id: string;
  name: string;
  line: string;
  treatments: Treatment[];
};

export const SPA_GROUPS: TreatmentGroup[] = [
  {
    id: "unwind",
    name: "Unwind",
    line: "Slow, easy pressure for days that have felt full.",
    treatments: [
      {
        name: "Swedish Massage",
        duration: "60 min",
        price: "AED 290",
        line: "Long, flowing strokes from head to toe.",
      },
      {
        name: "Relaxing Massage",
        duration: "60 min",
        price: "AED 300",
        line: "Gentle, unhurried, full-body calm.",
      },
      {
        name: "Neck & Shoulder Massage",
        duration: "20 min",
        price: "AED 120",
        line: "A focused release for neck and shoulders.",
      },
    ],
  },
  {
    id: "release",
    name: "Release",
    line: "More focused work for where you carry your tension.",
    treatments: [
      {
        name: "Deep Tissue",
        duration: "60 min",
        price: "AED 390",
        line: "Slow, firm pressure for tight spots.",
      },
      {
        name: "Sports Massage",
        duration: "60 min",
        price: "AED 350",
        line: "Deep, targeted work for active bodies.",
      },
      {
        name: "Back, Neck & Shoulder Massage",
        duration: "30 min",
        price: "AED 150",
        line: "Focused tension release for the upper body.",
      },
      {
        name: "Lymphatic Drainage Massage",
        duration: "60 min",
        price: "AED 390",
        line: "Light, rhythmic strokes across the body.",
      },
    ],
  },
  {
    id: "body",
    name: "Body",
    line: "Firmer, brisker rituals with a little more intention.",
    treatments: [
      {
        name: "Slimming Massage",
        duration: "60 min",
        price: "AED 390",
        line: "A brisk, full-body massage.",
      },
      {
        name: "Anti Cellulite Massage",
        duration: "60 min",
        price: "AED 390",
        line: "A firm, focused body treatment.",
      },
      {
        name: "Pregnancy Massage",
        duration: "60 min",
        price: "AED 350",
        line: "A gentle, comfortable massage for expectant mothers.",
      },
    ],
  },
  {
    id: "face",
    name: "Face",
    line: "Small rituals for a fresh, rested look.",
    treatments: [
      {
        name: "Face Massage",
        duration: "30 min",
        price: "AED 150",
        line: "A relaxing facial massage for a fresh glow.",
      },
      {
        name: "Korean Face Mask Sheet",
        duration: "15 min",
        price: "AED 45",
        line: "A cooling sheet mask — easy to add to any treatment.",
      },
    ],
  },
];

export const HOME_SPA_GROUPS = [
  {
    name: "Massage",
    items: [
      { name: "Swedish Massage", duration: "60 min", price: "AED 290" },
      { name: "Deep Tissue", duration: "60 min", price: "AED 390" },
      { name: "Back, Neck & Shoulder", duration: "30 min", price: "AED 150" },
    ],
  },
  {
    name: "Face",
    items: [
      { name: "Face Massage", duration: "30 min", price: "AED 150" },
      { name: "Korean Face Mask Sheet", duration: "15 min", price: "AED 45" },
    ],
  },
];

export function spaBookUrl(treatment: Pick<Treatment, "name" | "duration" | "price">) {
  return whatsappUrl(
    `Hi In The Pink, I'd like to book the ${treatment.name} (${treatment.duration}, ${treatment.price}). What times do you have available?`,
  );
}
