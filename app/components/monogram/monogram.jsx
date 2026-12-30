import { forwardRef } from 'react';
import { bitmapToPath } from '~/utils/bitmap';
import { classes } from '~/utils/style';
import { monogramBitmap } from './monogram-bitmap';
import styles from './monogram.module.css';

const path = bitmapToPath(monogramBitmap);

export const Monogram = forwardRef(({ className, ...props }, ref) => (
  <svg
    aria-hidden
    className={classes(styles.monogram, className)}
    width="66"
    height="30"
    viewBox="0 0 33 15"
    shapeRendering="crispEdges"
    ref={ref}
    {...props}
  >
    <path d={path} />
  </svg>
));
