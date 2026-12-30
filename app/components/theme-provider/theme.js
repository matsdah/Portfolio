import { pxToRem } from '~/utils/style';

// Full list of tokens
const baseTokens = {
  black: '#000',
  white: '#fff',
  bezierFastoutSlowin: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
  durationXS: '200ms',
  durationS: '300ms',
  durationM: '400ms',
  durationL: '600ms',
  durationXL: '800ms',
  systemFontStack:
    'system-ui, -apple-system, BlinkMacSystemFont, San Francisco, Roboto, Segoe UI, Ubuntu, Helvetica Neue, sans-serif',
  fontStack: `'Geist Pixel', var(--systemFontStack)`,
  fontStackDisplay: `'Jersey 15', var(--systemFontStack)`,
  monoFontStack:
    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace',
  fontWeightRegular: 400,
  // Both typefaces have a single weight
  fontWeightMedium: 400,
  fontWeightBold: 400,
  // The display face is drawn on a 15px grid, so multiples of 15 are the sharpest
  fontSizeH0: pxToRem(150),
  fontSizeH1: pxToRem(90),
  fontSizeH2: pxToRem(60),
  fontSizeH3: pxToRem(45),
  fontSizeH4: pxToRem(30),
  fontSizeH5: pxToRem(24),
  fontSizeUi: pxToRem(22),
  fontSizeBodyXL: pxToRem(22),
  fontSizeBodyL: pxToRem(20),
  fontSizeBodyM: pxToRem(18),
  fontSizeBodyS: pxToRem(16),
  fontSizeBodyXS: pxToRem(14),
  lineHeightTitle: '0.9',
  lineHeightBody: '1.5',
  maxWidthS: '540px',
  maxWidthM: '720px',
  maxWidthL: '1096px',
  maxWidthXL: '1680px',
  line: '2px',
  barHeight: '44px',
  spaceOuter: '64px',
  spaceXS: '4px',
  spaceS: '8px',
  spaceM: '16px',
  spaceL: '24px',
  spaceXL: '32px',
  space2XL: '48px',
  space3XL: '64px',
  space4XL: '96px',
  space5XL: '128px',
  zIndex0: 0,
  zIndex1: 4,
  zIndex2: 8,
  zIndex3: 16,
  zIndex4: 32,
  zIndex5: 64,
};

// Tokens that change based on viewport size
const tokensDesktop = {};

const tokensLaptop = {
  maxWidthS: '480px',
  maxWidthM: '640px',
  maxWidthL: '1000px',
  maxWidthXL: '1100px',
  spaceOuter: '48px',
  fontSizeH0: pxToRem(120),
};

const tokensTablet = {
  spaceOuter: '24px',
  fontSizeH0: pxToRem(90),
  fontSizeH1: pxToRem(75),
};

const tokensMobile = {
  spaceOuter: '12px',
  fontSizeH0: pxToRem(75),
  fontSizeH1: pxToRem(60),
  fontSizeH2: pxToRem(45),
  fontSizeBodyL: pxToRem(18),
  fontSizeBodyM: pxToRem(17),
};

const tokensMobileSmall = {
  spaceOuter: '8px',
  fontSizeH0: pxToRem(60),
};

// Tokens that change based on theme
// The screen only has two colors, so greys are patterns of dots and the dark theme
// swaps them around
const shared = {
  backgroundLight: 'var(--background)',
  primary: 'var(--text)',
  accent: 'var(--text)',
  error: 'var(--text)',
  textTitle: 'var(--text)',
  textBody: 'var(--text)',
  textLight: 'var(--text)',
  dither:
    'conic-gradient(at 2px 2px, transparent 75%, var(--text) 0) 0 0 / 4px 4px',
  desktop:
    'conic-gradient(at 2px 2px, transparent 75%, var(--text) 0) 0 0 / 8px 8px, conic-gradient(at 2px 2px, transparent 75%, var(--text) 0) 4px 4px / 8px 8px',
};

const dark = {
  background: 'var(--black)',
  text: 'var(--white)',
  ...shared,
};

const light = {
  background: 'var(--white)',
  text: 'var(--black)',
  ...shared,
};

export const tokens = {
  base: baseTokens,
  desktop: tokensDesktop,
  laptop: tokensLaptop,
  tablet: tokensTablet,
  mobile: tokensMobile,
  mobileS: tokensMobileSmall,
};

export const themes = { dark, light };
