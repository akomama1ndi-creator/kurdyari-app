import React from 'react';
import Svg, { Polygon } from 'react-native-svg';
import { colors } from '../theme';

// A jagged ridge line echoing the Zagros mountains — used under every screen header
// so the terrain motif recurs as structure, not just decoration.
export default function MountainDivider({ width = 400, height = 22, color = colors.stoneCream }) {
  const peaks = 9;
  const step = width / peaks;
  let points = `0,${height} `;
  for (let i = 0; i <= peaks; i++) {
    const x = i * step;
    const y = i % 2 === 0 ? height * 0.15 : height * 0.85;
    points += `${x},${y} `;
  }
  points += `${width},${height}`;

  return (
    <Svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      <Polygon points={points} fill={color} />
    </Svg>
  );
}
