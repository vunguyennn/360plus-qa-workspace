import type { WP } from '../../kit/Pointer';
import { sc } from './script';

// Cursor path for picking "Collects" in the QA Academy list (page coordinates).
export const P_PICK: WP[] = [
  { at: sc(3).start + 4, x: 1010, y: 1500 },
  { at: sc(3).start + 40, x: 600, y: 1206, click: true },
  { at: sc(3).start + 66, x: 1010, y: 1330 },
];
