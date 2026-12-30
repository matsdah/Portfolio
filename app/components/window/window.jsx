import { useLocation } from '@remix-run/react';
import { useEffect, useId, useState } from 'react';
import { useI18n } from '~/i18n';
import { classes } from '~/utils/style';
import styles from './window.module.css';

/**
 * Desktop window with a title bar. The box in the title bar rolls the window up to just
 * its title, and linking to the window's `id` rolls it back down.
 */
export const Window = ({
  id,
  title,
  headingLevel = 2,
  as: Component = 'section',
  className,
  bodyClassName,
  children,
  ...rest
}) => {
  const [open, setOpen] = useState(true);
  const { t } = useI18n();
  const location = useLocation();
  const generatedId = useId();
  const titleId = `${id || generatedId}-title`;
  const bodyId = `${id || generatedId}-body`;
  const Heading = `h${headingLevel}`;

  useEffect(() => {
    if (id && location.hash === `#${id}`) setOpen(true);
  }, [id, location]);

  return (
    <Component
      className={classes(styles.window, className)}
      id={id}
      aria-labelledby={titleId}
      tabIndex={id ? -1 : undefined}
      {...rest}
    >
      <div className={styles.titleBar} onDoubleClick={() => setOpen(!open)}>
        <button
          type="button"
          className={styles.box}
          aria-expanded={open}
          aria-controls={bodyId}
          aria-label={`${open ? t.window.collapse : t.window.expand}: ${title}`}
          onClick={() => setOpen(!open)}
          onDoubleClick={event => event.stopPropagation()}
        />
        <Heading className={styles.title} id={titleId}>
          {title}
        </Heading>
      </div>
      <div className={classes(styles.body, bodyClassName)} id={bodyId} hidden={!open}>
        {children}
      </div>
    </Component>
  );
};
