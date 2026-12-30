import { forwardRef, useId } from 'react';
import { classes } from '~/utils/style';
import styles from './monogram.module.css';

export const Monogram = forwardRef(({ highlight, className, ...props }, ref) => {
  const id = useId();
  const clipId = `${id}monogram-clip`;

  return (
    <svg
      aria-hidden
      className={classes(styles.monogram, className)}
      width="66"
      height="29"
      viewBox="0 0 66 29"
      ref={ref}
      {...props}
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M66 29h-6.5a6 6 0 0 1-5.2-3.1l-1.88-3.4h-7.5l1.33-3h4.5L46.6 12l-4 9L47 29h-6.5a6 6 0 0 1-5.2-3.1L27.6 12l-4 9L28 29h-6.5a6 6 0 0 1-5.2-3.1L7.5 10 12 0l10.5 19L31 0l10.5 19L50 0l16 29ZM.3 26.2A2 2 0 0 0 2 29h7L3.5 19 .3 26.2Z" />
        </clipPath>
      </defs>
      <rect clipPath={`url(#${clipId})`} width="100%" height="100%" />
      {highlight && (
        <g clipPath={`url(#${clipId})`}>
          <rect className={styles.highlight} width="100%" height="100%" />
        </g>
      )}
    </svg>
  );
});
