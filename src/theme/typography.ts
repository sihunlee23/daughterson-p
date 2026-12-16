export type FontScaleKey = 'normal' | 'large' | 'xlarge';

export const fontScaleOptions: { key: FontScaleKey; label: string; factor: number }[] = [
  { key: 'normal', label: '보통', factor: 1 },
  { key: 'large', label: '크게', factor: 1.15 },
  { key: 'xlarge', label: '매우 크게', factor: 1.3 },
];

export const factorFor = (key: FontScaleKey) =>
  fontScaleOptions.find((o) => o.key === key)?.factor ?? 1;
