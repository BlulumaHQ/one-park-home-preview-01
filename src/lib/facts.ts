// Every fact on this site comes from the two earlier One Park previews (legacy branch of
// one-park-home-preview-01 and one-park-home-03), where both agree. Nothing here is invented:
// no prices, sizes, distances or reviews were added. Check with the client before launch.
export const NAME = "One Park";
export const TAGLINE = "A community in bloom";
export const PITCH = "Three terraced towers encircling a private park in Central Richmond.";
export const HOMES = "1, 2 & 3 bedroom homes";
export const READY = "Recently completed and ready for move in";
export const ADDRESS = "8071 Park Rd, Richmond, BC";
export const MAP_URL = "https://maps.app.goo.gl/s3fRMDS1qH8cb7Bv7";
export const PHONES = ["604-821-8883", "604-565-2836"] as const;
export const HOURS = "Open daily 12–5pm";
export const CLOSED = "Closed Fridays";
export const DISCLAIMER = "Design concept for portfolio purposes only. Not the official website of One Park.";
export const tel = (p: string) => `tel:+1${p.replace(/\D/g, "")}`;

export const AMENITIES = [
  { k: "park", t: "Private park", d: "Ample greenspace and landscaped gardens at the centre of the three towers." },
  { k: "wellness", t: "The Wellness Wing", d: "A well-equipped gym, sauna and steam room, built in." },
  { k: "grocery", t: "Sungiven Foods", d: "An international grocery store, part of the community's ecosystem of amenities." },
] as const;

export const NEARBY = ["Richmond Centre", "Shopping", "Dining", "Entertainment"] as const;

export const PHOTO = {
  courtyard: { src: "/images/one-park-richmond-private-park-courtyard.webp", alt: "Landscaped private park and curved garden paths between the One Park towers", w: 1200, h: 571 },
  gym: { src: "/images/one-park-richmond-wellness-wing-gym.webp", alt: "Fitness centre in the One Park Wellness Wing with weights, treadmills and floor-to-ceiling windows", w: 1200, h: 571 },
  towers: { src: "/images/one-park-richmond-terraced-towers.webp", alt: "Terraced balconies of the One Park towers in Central Richmond", w: 1200, h: 571 },
  living: { src: "/images/one-park-richmond-living-room.webp", alt: "Bright One Park living room with large windows and a city view", w: 1200, h: 571 },
  kitchen: { src: "/images/one-park-richmond-kitchen-dining.webp", alt: "One Park kitchen with island, dining table and a bedroom beyond", w: 1200, h: 571 },
  lounge: { src: "/images/one-park-richmond-lounge-corner.webp", alt: "Sunny corner of a One Park home with two cane chairs and a low table", w: 1200, h: 571 },
} as const;
export type PhotoKey = keyof typeof PHOTO;
