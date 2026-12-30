import profileImgLarge from '~/assets/profile-large.jpg';
import profileImg from '~/assets/profile.jpg';
import { Button } from '~/components/button';
import { DitherImage } from '~/components/dither-image';
import { Text } from '~/components/text';
import { Window } from '~/components/window';
import { useI18n } from '~/i18n';
import { socialLinks } from '~/layouts/navbar/nav-data';
import styles from './profile.module.css';

export const Profile = ({ id }) => {
  const { t, localize } = useI18n();
  const { profile } = t.home;

  return (
    <Window
      id={id}
      title={profile.tag}
      className={styles.window}
      bodyClassName={styles.body}
    >
      <DitherImage
        photo
        className={styles.portrait}
        srcSet={`${profileImg} 480w, ${profileImgLarge} 960w`}
        src={profileImg}
        sizes="240px"
        width={960}
        height={1440}
        alt={profile.imageAlt}
      />
      <div className={styles.content}>
        <p className={styles.greeting}>{profile.title}</p>
        <Text as="p" size="l">
          {profile.intro}
        </Text>
        <Text as="p" size="l">
          {profile.outro}
        </Text>
        <Button className={styles.button} href={localize('/contact')}>
          {profile.button}
        </Button>
        <ul className={styles.links} aria-label={t.nav.links}>
          {socialLinks.map(({ label, url }) => (
            <li key={label}>
              <a
                className={styles.link}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Window>
  );
};
