import { classes } from '~/utils/style';
import styles from './dot-gradient.module.css';

/**
 * Decorative halftone pattern. The dots are an svg mask over a themed color gradient
 */
export const DotGradient = ({ direction = 'vertical', className, ...rest }) => (
  <div
    aria-hidden
    className={classes(styles.dots, className)}
    data-direction={direction}
    {...rest}
  />
);
