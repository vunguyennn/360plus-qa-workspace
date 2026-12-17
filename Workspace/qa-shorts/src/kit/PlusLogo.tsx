import React from 'react';
import { Img, staticFile } from 'remotion';

/** Keep the previous layout footprint while displaying the transparent 5:1 artwork. */
export const PlusLogo: React.FC<{ s?: number }> = ({ s = 24 }) => (
  <div style={{ display: 'grid', placeItems: 'center', flexShrink: 0,
    height: s * 1.875, width: Math.round(s * 1.875 * 145 / 46) }}>
    <Img
      src={staticFile('brand/360-plus.png')}
      alt="360° Plus"
      style={{ display: 'block', height: Math.min(s, 72), width: 'auto' }}
    />
  </div>
);
