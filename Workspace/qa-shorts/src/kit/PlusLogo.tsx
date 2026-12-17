import React from 'react';
import { Img, staticFile } from 'remotion';

/** Vu's 145 × 46 wordmark. Keep its original padding and aspect ratio. */
export const PlusLogo: React.FC<{ s?: number }> = ({ s = 24 }) => (
  <Img
    src={staticFile('brand/360-plus.png')}
    alt="360° Plus"
    style={{ display: 'block', height: s * 1.875, width: 'auto', borderRadius: s * 0.45 }}
  />
);
