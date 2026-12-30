import { useEffect, useRef, useState } from 'react';
import { useI18n } from '~/i18n';
import { classes, cssProps, pixelSize } from '~/utils/style';
import { dither } from './dither';
import styles from './dither-image.module.css';

/**
 * Image shown in black and white dots, with a checkbox to see the original in color.
 * `pixel` is the size of the dots in css pixels, and `photo` uses tones suited to photos
 * instead of screenshots.
 */
export const DitherImage = ({
  className,
  alt,
  width,
  height,
  pixel = 1,
  photo = false,
  ...rest
}) => {
  const [color, setColor] = useState(false);
  const imageRef = useRef();
  const canvasRef = useRef();
  const { t } = useI18n();

  useEffect(() => {
    const image = imageRef.current;
    const canvas = canvasRef.current;
    let frame;

    const draw = () => {
      const { width: boxWidth, height: boxHeight } = image.getBoundingClientRect();
      if (!image.complete || !image.naturalWidth || !boxWidth) return;

      const size = pixelSize(pixel);
      const columns = Math.ceil(boxWidth / size);
      const rows = Math.ceil(boxHeight / size);
      if (canvas.width === columns && canvas.height === rows && canvas.dataset.drawn) {
        return;
      }

      const context = canvas.getContext('2d', { willReadFrequently: true });
      canvas.width = columns;
      canvas.height = rows;
      canvas.style.width = `${columns * size}px`;
      canvas.style.height = `${rows * size}px`;
      context.imageSmoothingQuality = 'high';
      context.drawImage(image, 0, 0, columns, rows);
      const pixels = context.getImageData(0, 0, columns, rows);
      dither(pixels, { photo });
      context.putImageData(pixels, 0, 0);
      canvas.dataset.drawn = 'true';
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(schedule);
    observer.observe(image);
    image.addEventListener('load', schedule);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      image.removeEventListener('load', schedule);
    };
  }, [pixel, photo]);

  return (
    <div className={classes(styles.container, className)}>
      <div
        className={styles.frame}
        data-color={color}
        style={cssProps({ ratio: `${width} / ${height}` })}
      >
        <img
          className={styles.image}
          data-dither-original
          ref={imageRef}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          {...rest}
        />
        <canvas aria-hidden className={styles.canvas} ref={canvasRef} />
      </div>
      <label className={styles.label}>
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={color}
          onChange={event => setColor(event.target.checked)}
        />
        {t.showColor}
      </label>
    </div>
  );
};
