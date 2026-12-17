/**
 * Tokens inspirados no Marsha Design System (Lacrei Saúde).
 * Nomes seguem o padrão do guia: color-background-default, color-text-default,
 * border-radius-md, spacing-inset-xs, shadow-small...
 *
 * CONFIRMADO no guia: Nunito, verde #018762, border-radius-md 16px,
 * spacing-inset-xs 8px, alvo de toque mínimo 48px, foco com borda >= 2px.
 * PROVISÓRIO (conferir no Figma): demais cores, escala tipográfica e sombras.
 */
export const theme = {
  color: {
    brandTeal: '#018383', // do componente Tag (Figma)
    brandBlue: '#014687', // do componente Tag (Figma)
    dangerBackground: '#B3261E',
    dangerHover: '#8C1D18',
    dangerPressed: '#701612',
    brandPrimary: '#018762', // branco sobre ele = ~4.5:1 (limite AA para texto normal)
    brandPrimaryHover: '#016B4E',
    brandPrimaryPressed: '#01553E',
    backgroundDefault: '#FFFFFF',
    backgroundSoft: '#F3FBF8',
    backgroundFooter: '#E6F5EF',
    textDefault: '#1F2A26',
    textMuted: '#4A5651',
    textOnBrand: '#FFFFFF',
    textLink: '#016B4E',
    borderDefault: '#B9DCCF',
    borderStrong: '#5C6B65',
    focusRing: '#0B3D91',
    disabledBackground: '#E3E7E5',
    disabledText: '#6B7571',
    feedbackErrorText: '#B3261E',
    feedbackErrorBackground: '#FDECEA',
    feedbackInfoBackground: '#E8F1FD',
    feedbackInfoText: '#0B3D91',
  },
  font: {
    family: "var(--font-nunito, 'Nunito'), 'Nunito', system-ui, -apple-system, 'Segoe UI', sans-serif",
    size: { sm: '0.875rem', md: '1rem', lg: '1.25rem', xl: '1.75rem', xxl: '2.5rem' },
    weight: { regular: 400, semibold: 600, bold: 700, extrabold: 800 },
  },
  space: {
    insetXs: '8px',
    insetSm: '12px',
    insetMd: '16px',
    insetLg: '24px',
    insetXl: '32px',
    insetXxl: '48px',
  },
  gradient: { brand: 'linear-gradient(90deg, #018383, #014687)' },
  radius: { sm: '8px', md: '16px', pill: '999px' },
  shadow: { small: '0 2px 6px rgba(1, 60, 44, 0.12)' },
  touchTarget: '48px',
  breakpoint: { tablet: '768px', desktop: '1100px' },
  container: '1120px',
} as const;

export type AppTheme = typeof theme;
