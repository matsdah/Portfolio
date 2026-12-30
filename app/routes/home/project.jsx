import { Button } from '~/components/button';
import { DitherImage } from '~/components/dither-image';
import { Text } from '~/components/text';
import { Window } from '~/components/window';
import { useI18n } from '~/i18n';
import { media } from '~/utils/style';
import styles from './project.module.css';

export const Project = ({ id, title, description, facts, alt, link, image }) => {
  const { t, localize } = useI18n();

  const getButtonText = () => {
    if (link.startsWith('https://github.com/')) return t.home.viewCode;
    return link.includes('://') ? t.home.viewWebsite : t.home.viewProject;
  };

  return (
    <Window id={id} title={title} className={styles.window} bodyClassName={styles.body}>
      <DitherImage
        smooth
        toggle={image.color !== false}
        className={styles.image}
        srcSet={image.srcSet}
        src={image.src}
        sizes={`(max-width: ${media.tablet}px) 100vw, 680px`}
        width={1280}
        height={800}
        alt={alt}
      />
      <div className={styles.details}>
        <Text as="p">{description}</Text>
        <dl className={styles.facts}>
          {facts.map(({ label, value }) => (
            <div key={label} className={styles.fact}>
              <dt className={styles.label}>{label}</dt>
              <dd className={styles.value}>{value}</dd>
            </div>
          ))}
        </dl>
        <Button
          className={styles.button}
          href={link.includes('://') ? link : localize(link)}
          aria-label={`${getButtonText()}: ${title}`}
        >
          {getButtonText()}
        </Button>
      </div>
    </Window>
  );
};
