import { Button } from '~/components/button';
import { PixelIcon } from '~/components/pixel-icon';
import { Text } from '~/components/text';
import { useI18n } from '~/i18n';
import styles from './error.module.css';

export function Error({ error }) {
  const { t, localize } = useI18n();
  const { status } = error;

  const getText = () => {
    switch (status) {
      case 404:
        return { title: t.error.notFoundTitle, message: t.error.notFoundMessage };
      case 405:
        return { title: t.error.methodTitle, message: t.error.methodMessage };
      default:
        return { title: t.error.defaultTitle, message: t.error.defaultMessage };
    }
  };

  const { title, message } = getText();

  return (
    <section className={styles.page} aria-labelledby="error-title">
      <div className={styles.dialog}>
        <div className={styles.content}>
          <PixelIcon icon="bomb" className={styles.icon} />
          <div className={styles.text}>
            <h1 className={styles.title} id="error-title">
              {title}
            </h1>
            <Text as="p">{message}</Text>
            {status && (
              <Text as="p">
                {t.error.code} = {status}
              </Text>
            )}
          </div>
          <div className={styles.actions}>
            {!status && (
              <Button secondary onClick={() => window.location.reload()}>
                {t.error.retry}
              </Button>
            )}
            <Button href={localize('/')} reloadDocument={!status}>
              {t.backToHomepage}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
