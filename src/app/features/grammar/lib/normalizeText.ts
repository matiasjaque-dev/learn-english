const ACCENT_MAP: Record<string, string> = {
  á: "a",
  é: "e",
  í: "i",
  ó: "o",
  ú: "u",
  ü: "u",
  ñ: "n",
  Á: "a",
  É: "e",
  Í: "i",
  Ó: "o",
  Ú: "u",
  Ü: "u",
  Ñ: "n",
};

const removeAccents = (text: string): string =>
  text
    .split("")
    .map((char) => ACCENT_MAP[char] ?? char)
    .join("");

export const normalizeText = (text: string): string =>
  removeAccents(text.trim().toLowerCase());

export const normalizeSentence = (text: string): string =>
  text.trim().replace(/\s+/g, " ");
