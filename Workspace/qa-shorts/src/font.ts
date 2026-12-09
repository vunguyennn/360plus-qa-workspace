import { loadFont } from '@remotion/google-fonts/BeVietnamPro';

export const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800'],
  subsets: ['vietnamese', 'latin', 'latin-ext'],
});
