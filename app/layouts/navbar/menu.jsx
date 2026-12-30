import { Link } from '@remix-run/react';
import { useId, useRef } from 'react';
import { classes } from '~/utils/style';
import styles from './menu.module.css';

/**
 * Pull-down menu of links. `groups` is a list of `{ label?, items }`, separated by rules.
 * Which menu is open is up to the parent, as only one can be open at a time.
 */
export const Menu = ({ label, groups, open, onOpenChange, onHover, className }) => {
  const id = useId();
  const buttonRef = useRef();
  const listRef = useRef();

  const handleKeyDown = event => {
    if (event.key === 'Escape' && open) {
      onOpenChange(false);
      buttonRef.current.focus();
      return;
    }

    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;

    event.preventDefault();

    if (!open) {
      onOpenChange(true);
      return;
    }

    const links = Array.from(listRef.current.querySelectorAll('a'));
    const index = links.indexOf(document.activeElement);
    const step = event.key === 'ArrowDown' ? 1 : -1;
    const next = index === -1 && step === -1 ? links.length - 1 : index + step;
    links[(next + links.length) % links.length].focus();
  };

  return (
    <div
      role="presentation"
      className={classes(styles.menu, className)}
      onKeyDown={handleKeyDown}
    >
      <button
        type="button"
        className={styles.button}
        aria-expanded={open}
        aria-controls={id}
        ref={buttonRef}
        onClick={() => onOpenChange(!open)}
        onPointerEnter={event => event.pointerType === 'mouse' && onHover()}
      >
        {label}
      </button>
      <div className={styles.list} id={id} ref={listRef} hidden={!open}>
        {groups.map(({ label: groupLabel, items }, index) => (
          <ul key={index} className={styles.group} aria-label={groupLabel}>
            {items.map(({ label, url }) => (
              <li key={url}>
                {url.includes('://') ? (
                  <a
                    className={styles.item}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onOpenChange(false)}
                  >
                    {label}
                  </a>
                ) : (
                  <Link
                    className={styles.item}
                    prefetch="intent"
                    to={url}
                    onClick={() => onOpenChange(false)}
                  >
                    {label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};
