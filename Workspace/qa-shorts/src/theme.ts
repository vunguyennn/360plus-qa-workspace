export const W = 1080;
export const H = 1920;
export const FPS = 30;

export const theme = {
  primary: '#3E5192',
  gradFrom: '#3E5192',
  gradTo: '#6076C2',
  bg: '#FAF8F4',
  card: '#FFFFFF',
  line: '#E6E0D6',
  ink: '#1F2429',
  sub: '#5A6169',
  navy: '#16263F',
  hookKey: '#FFD84D',
  subKeyOnGrad: '#FFE27A',
  ok: '#2E7D5B',
  okBg: '#E3F2EA',
  warn: '#B7791F',
  warnBg: '#FBF1DC',
  soft: '#EEF1F8',
  shadow: 'rgba(31,36,41,0.14)',
};

export const grad = `linear-gradient(110deg, ${theme.gradFrom}, ${theme.gradTo})`;
export const hookGrad = `linear-gradient(160deg, ${theme.navy}, ${theme.gradFrom})`;

// Safe area and horizontal centre.
export const safe = { x0: 140, x1: 940, y0: 170, y1: 1630, cx: 540, w: 800 };
