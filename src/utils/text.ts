export function normalize(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .normalize("NFD") // methode qui decompose les accents
    .replace(/\p{Diacritic}/gu, ""); // regex pour vidé l'accent de la chain precedente .. "`" => diacritique
  // /g global u unicode
}

export function capitalize(text: string): string {
  const trimmed = text.trim();
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}
