import entries from "./attractions.json";

export type Language = "id" | "en";
export const attractions = entries;
export const nearbyPath = (lang: Language, slug = "") =>
  `${lang === "id" ? "/wisata/" : "/en/nearby/"}${slug ? slug + "/" : ""}`;

const pairs = [
  ["/", "/en/"],
  ["/kebijakan-privasi/", "/en/privacy/"],
  ["/syarat-ketentuan/", "/en/terms/"],
  ["/pengaturan-cookie/", "/en/cookies/"],
  [nearbyPath("id"), nearbyPath("en")],
  ...attractions.map(({ slug }) => [nearbyPath("id", slug), nearbyPath("en", slug)]),
];

export function languagePair(route: string) {
  return pairs.find((pair) => pair.includes(route.endsWith("/") ? route : route + "/"));
}
