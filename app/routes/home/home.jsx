import { Footer } from '~/components/footer';
import { baseMeta } from '~/utils/meta';
import { Intro } from './intro';
import { Profile } from './profile';
import { ProjectSummary } from './project-summary';
import { useEffect, useRef, useState } from 'react';
import { getTranslations, useI18n } from '~/i18n';
import { projects } from '~/projects';
import styles from './home.module.css';

// Prefetch draco decoder wasm for the project models
export const links = () => {
  if (!projects.length) return [];

  return [
    {
      rel: 'prefetch',
      href: '/draco/draco_wasm_wrapper.js',
      as: 'script',
      type: 'text/javascript',
      importance: 'low',
    },
    {
      rel: 'prefetch',
      href: '/draco/draco_decoder.wasm',
      as: 'fetch',
      type: 'application/wasm',
      importance: 'low',
    },
  ];
};

export const meta = ({ location }) => {
  const { home } = getTranslations(location.pathname);
  return baseMeta({ title: home.metaTitle, description: home.metaDescription });
};

export const Home = () => {
  const { t } = useI18n();
  const [visibleSections, setVisibleSections] = useState([]);
  const [scrollIndicatorHidden, setScrollIndicatorHidden] = useState(false);
  const intro = useRef();
  const details = useRef();
  const projectSections = useRef([]);

  useEffect(() => {
    const sections = [intro.current, ...projectSections.current, details.current];

    const sectionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const section = entry.target;
            observer.unobserve(section);
            if (visibleSections.includes(section)) return;
            setVisibleSections(prevSections => [...prevSections, section]);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );

    const indicatorObserver = new IntersectionObserver(
      ([entry]) => {
        setScrollIndicatorHidden(!entry.isIntersecting);
      },
      { rootMargin: '-100% 0px 0px 0px' }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

    indicatorObserver.observe(intro.current);

    return () => {
      sectionObserver.disconnect();
      indicatorObserver.disconnect();
    };
  }, [visibleSections]);

  return (
    <div className={styles.home}>
      <Intro
        id="intro"
        sectionRef={intro}
        scrollIndicatorHidden={scrollIndicatorHidden}
      />
      {projects.map(({ key, link, model }, index) => {
        const { title, description, alt } = t.home.projects[key];

        return (
          <ProjectSummary
            key={key}
            id={`project-${index + 1}`}
            alternate={index % 2 === 1}
            sectionRef={element => {
              projectSections.current[index] = element;
            }}
            visible={visibleSections.includes(projectSections.current[index])}
            index={index + 1}
            title={title}
            description={description}
            buttonText={link.includes('://') ? t.home.viewWebsite : t.home.viewProject}
            buttonLink={link}
            model={{ ...model, alt }}
          />
        );
      })}
      <Profile
        sectionRef={details}
        visible={visibleSections.includes(details.current)}
        id="details"
      />
      <Footer />
    </div>
  );
};
