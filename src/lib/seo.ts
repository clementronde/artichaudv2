export const SITE_URL = "https://artichaud-studio.fr";
export const SITE_NAME = "Artichaud Studio";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;

// Le gabarit de layout.tsx ajoute « | Artichaud Studio » : on le retire quand le titre complet dépasserait 70 caractères
const TITLE_SUFFIX = ` | ${SITE_NAME}`;
export function pageTitle(title: string): string | { absolute: string } {
  return title.length + TITLE_SUFFIX.length > 70 ? { absolute: title } : title;
}

export function cleanSeoText(text: string): string {
  return text
    .replace(/\s+/g, " ")
    .replace(/\s+([,.!?;:])/g, "$1")
    .replace(/([,.!?;:])(?=\S)/g, "$1 ")
    .trim();
}

export function truncateSeoDescription(text: string, maxLength = 155): string {
  const cleanText = cleanSeoText(text);

  if (cleanText.length <= maxLength) return cleanText;

  const shortened = cleanText.slice(0, maxLength + 1);
  const lastSeparator = Math.max(
    shortened.lastIndexOf("."),
    shortened.lastIndexOf("!"),
    shortened.lastIndexOf("?"),
    shortened.lastIndexOf(";")
  );
  const lastSpace = shortened.lastIndexOf(" ");
  const cutAt = lastSeparator > 90 ? lastSeparator + 1 : lastSpace;

  return `${shortened.slice(0, cutAt).trim()}...`;
}
