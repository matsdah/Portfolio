import { useMemo } from 'react';
import { bitmapToPath } from '~/utils/bitmap';
import { bitmaps } from './bitmaps';

/**
 * Bitmap icon. `scale` is the size of each of its pixels, so keep it a whole number.
 */
export const PixelIcon = ({ icon, scale = 2, ...rest }) => {
  const rows = bitmaps[icon];
  const path = useMemo(() => bitmapToPath(rows), [rows]);
  const width = rows[0].length;
  const height = rows.length;

  return (
    <svg
      aria-hidden
      width={width * scale}
      height={height * scale}
      viewBox={`0 0 ${width} ${height}`}
      fill="currentColor"
      shapeRendering="crispEdges"
      {...rest}
    >
      <path d={path} />
    </svg>
  );
};
