export const SITE = {
  name: "In The Pink",
  descriptor: "Ladies-only Pilates, spa and cafe in Dubai Hills.",
  phoneDisplay: "+971 52 560 5523",
  phoneHref: "tel:+971525605523",
  whatsappNumber: "971525605523",
  email: "inthepink.ae@gmail.com",
  instagramHandle: "@inthepink.ae",
  instagramHandleAlt: "@InThePinkAE",
  instagramUrl: "https://www.instagram.com/inthepink.ae",
  tagline: "In The Pink, more than fitness, it is your lifestyle.",
  addressLine1: "Park Heights Square 1",
  addressLine2: "Dubai Hills Estate, Dubai",
  addressFull: "Park Heights Square 1, Dubai Hills Estate, Dubai",
  mapsUrl: "https://maps.app.goo.gl/T8bHdmbXFDwdYhzd9",
  hours: [
    { days: "Monday – Friday", time: "7:30am – 10:00pm" },
    { days: "Saturday – Sunday", time: "8:00am – 9:00pm" },
  ],
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WA = {
  trial: whatsappUrl(
    "Hi In The Pink, I'd like to book my first trial class (AED 90). What times do you have available?",
  ),
  question: whatsappUrl(
    "Hi In The Pink, I have a question about classes, spa or the cafe.",
  ),
  parking: whatsappUrl(
    "Hi In The Pink, could you help me with parking directions for Park Heights Square 1?",
  ),
  spa: whatsappUrl(
    "Hi In The Pink, I'd like to book a massage or spa treatment. What do you have available?",
  ),
  cafe: whatsappUrl(
    "Hi In The Pink, I have a question about the cafe.",
  ),
  membership: whatsappUrl(
    "Hi In The Pink, I'd like to know more about memberships (3, 6 and 12 month plans) and class credits.",
  ),
  community: whatsappUrl(
    "Hi In The Pink, I'd like to hear about upcoming events and community gatherings.",
  ),
} as const;
