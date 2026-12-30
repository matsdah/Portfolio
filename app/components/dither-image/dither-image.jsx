import { useEffect, useRef, useState } from 'react';
import { useI18n } from '~/i18n';
import { classes, cssProps, pixelSize } from '~/utils/style';
import { dither } from './dither';
import styles from './dither-image.module.css';

/**
 * Image shown in black and white dots of `pixel` css pixels, with a checkbox to see the
 * original in color. `smooth` only removes the color, for images that need their detail,
 * like screenshots. Turn `toggle` off for images that have no color to show.
 */
export const DitherImage = ({
  className,
  alt,
  width,
  height,
  pixel = 1,
  smooth = false,
  toggle = true,
  ...rest
}) => {
  const [color, setColor] = useState(false);
  const imageRef = useRef();
  const canvasRef = useRef();
  const { t } = useI18n();

  useEffect(() => {
    if (smooth) return;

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
      dither(pixels);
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
  }, [pixel, smooth]);

  return (
    <div className={classes(styles.container, className)}>
      <div
        className={styles.frame}
        data-color={color}
        data-smooth={smooth}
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
        {!smooth && <canvas aria-hidden className={styles.canvas} ref={canvasRef} />}
      </div>
      {toggle && (
        <label className={styles.label}>
          <input
            type="checkbox"
            className={styles.checkbox}
            checked={color}
            onChange={event => setColor(event.target.checked)}
          />
          {t.showColor}
        </label>
      )}
    </div>
  );
};
