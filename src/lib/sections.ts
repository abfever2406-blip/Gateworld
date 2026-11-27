export const sections = [
  "destinos",
  "planeta",
  "agenda",
  "asesores",
  "tienda",
  "comunidad",
  "videos",
  "planes",
  "contacto",
  "como",
] as const;

export type SectionId = (typeof sections)[number];

export function isSection(value: string): value is SectionId {
  return (sections as readonly string[]).includes(value);
}
