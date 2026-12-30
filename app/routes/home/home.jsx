import { Footer } from '~/components/footer';
import { getTranslations, useI18n } from '~/i18n';
import { projects } from '~/projects';
import { baseMeta } from '~/utils/meta';
import { Paint } from './paint';
import { Profile } from './profile';
import { Project } from './project';
import styles from './home.module.css';

export const meta = ({ location }) => {
  const { home } = getTranslations(location.pathname);
  return baseMeta({ title: home.metaTitle, description: home.metaDescription });
};

export const Home = () => {
  const { t } = useI18n();

  return (
    <div className={styles.home}>
      <Paint id="intro" />
      {projects.map(({ key, link, image }, index) => (
        <Project
          key={key}
          id={`project-${index + 1}`}
          link={link}
          image={image}
          {...t.home.projects[key]}
        />
      ))}
      <Profile id="details" />
      <Footer />
    </div>
  );
};
