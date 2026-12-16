// 따라들 v3 디자인 시스템 — 와이어프레임 v3 팔레트 그대로
export const colors = {
  navy: '#1B2D45',
  navyDeep: '#0F1B2D',
  navyLight: '#2E4A6E',
  coral: '#E8856C',
  coralSoft: '#F4A893',
  safe: '#3D9970',
  safeBg: '#E8F5EE',
  warn: '#E2A03F',
  warnBg: '#FFF8EC',
  danger: '#D64545',
  dangerBg: '#FEF0F0',
  bg: '#F7F8FA',
  surface: '#FFFFFF',
  surfaceAlt: '#F0F2F5',
  border: '#E2E6EB',
  text: '#1A1F36',
  sub: '#6B7A90',
  hint: '#9EAAB8',
  white: '#FFFFFF',
} as const;

/** 투명도를 붙인 색 (#RRGGBB + alpha hex) */
export const withAlpha = (hex: string, alpha: number) =>
  hex + Math.round(Math.max(0, Math.min(1, alpha)) * 255).toString(16).padStart(2, '0');
