/** For searching: "Σπετσοφάι" and "σπετσοφαι" become the same, and so do both forms of the Greek sigma. */
export function simplifyText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replaceAll('ς', 'σ')
    .trim();
}
