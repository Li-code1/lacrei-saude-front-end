'use client';

import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }
  html { -webkit-text-size-adjust: 100%; scroll-behavior: smooth; }
  body {
    margin: 0;
    font-family: ${({ theme }) => theme.font.family};
    font-size: ${({ theme }) => theme.font.size.md};
    line-height: 1.6;
    color: ${({ theme }) => theme.color.textDefault};
    background: ${({ theme }) => theme.color.backgroundDefault};
  }
  h1, h2, h3 { line-height: 1.25; margin: 0; }
  p { margin: 0; }
  img, svg { max-width: 100%; height: auto; }
  a { color: ${({ theme }) => theme.color.textLink}; }

  /* Foco sempre visível: borda de 2px+ (checklist da Marsha) */
  :focus-visible {
    outline: 3px solid ${({ theme }) => theme.color.focusRing};
    outline-offset: 2px;
  }

  .sr-only {
    position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
  }
  .skip-link {
    position: absolute; left: 8px; top: -100px; background: #fff; color: #000;
    padding: 12px 16px; border: 2px solid #0b3d91; border-radius: 8px; z-index: 10;
  }
  .skip-link:focus { top: 8px; }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
`;
