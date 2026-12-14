export function formatDiseaseLabel(label: string): string {
  const titleCase = (value: string) =>
    value
      .replaceAll('_', ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/\b[a-z]/gi, (letter) => letter.toLocaleUpperCase());
  const [plant, condition] = label.split('___', 2);

  if (!plant || !condition) return titleCase(label);
  return `${titleCase(plant)} – ${titleCase(condition)}`;
}

export function formatConfidence(confidence: number, locale: string): string {
  const percentage = Math.min(1, Math.max(0, confidence)) * 100;
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(percentage)}%`;
}
