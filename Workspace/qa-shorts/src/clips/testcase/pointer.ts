import type { WP } from '../../kit/Pointer';
import { sc } from './script';

// Cursor paths (page coordinates). Clicks line up with chips / ticks appearing.
export const P_SETUP: WP[] = [
  { at: sc(5).start + 4, x: 1010, y: 1180 },
  { at: sc(5).start + 50, x: 438, y: 706, click: true },
  { at: sc(6).start + 20, x: 520, y: 800 },
  { at: sc(6).start + 58, x: 244, y: 968, click: true },
  { at: sc(6).start + 80, x: 426, y: 968, click: true },
  { at: sc(6).start + 102, x: 609, y: 968, click: true },
  { at: sc(6).start + 132, x: 1010, y: 1150 },
];

export const P_SOURCE: WP[] = [
  { at: sc(7).start + 4, x: 1010, y: 1300 },
  { at: sc(7).start + 16, x: 771, y: 1270, click: true },
  { at: sc(7).start + 34, x: 785, y: 1378, click: true },
  { at: sc(7).start + 52, x: 771, y: 1486, click: true },
  { at: sc(7).start + 74, x: 1010, y: 1500 },
];

export const P_REVIEW: WP[] = [
  { at: sc(11).start + 14, x: 1010, y: 1000 },
  { at: sc(11).start + 38, x: 200, y: 812, click: true },
  { at: sc(11).start + 74, x: 200, y: 920, click: true },
  { at: sc(11).start + 110, x: 200, y: 1028, click: true },
  { at: sc(11).start + 152, x: 540, y: 1300, click: true },
  { at: sc(11).start + 180, x: 1010, y: 1420 },
];
