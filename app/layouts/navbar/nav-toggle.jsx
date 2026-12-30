import { Button } from '~/components/button';
import { Icon } from '~/components/icon';
import { useI18n } from '~/i18n';
import styles from './nav-toggle.module.css';

export const NavToggle = ({ menuOpen, ...rest }) => {
  const { t } = useI18n();

  return (
    <Button
      iconOnly
      className={styles.toggle}
      aria-label={t.nav.menu}
      aria-expanded={menuOpen}
      {...rest}
    >
      <div className={styles.inner}>
        <Icon className={styles.icon} data-menu={true} data-open={menuOpen} icon="menu" />
        <Icon
          className={styles.icon}
          data-close={true}
          data-open={menuOpen}
          icon="close"
        />
      </div>
    </Button>
  );
};
