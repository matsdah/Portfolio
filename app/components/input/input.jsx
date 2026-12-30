import { useId } from 'react';
import { classes } from '~/utils/style';
import { TextArea } from './text-area';
import styles from './input.module.css';

export const Input = ({
  id,
  label,
  value,
  multiline,
  className,
  style,
  error,
  onBlur,
  autoComplete,
  required,
  maxLength,
  minRows,
  type,
  onChange,
  name,
  ...rest
}) => {
  const generatedId = useId();
  const inputId = id || `${generatedId}input`;
  const errorId = `${inputId}-error`;
  const InputElement = multiline ? TextArea : 'input';

  return (
    <div
      className={classes(styles.container, className)}
      data-error={!!error}
      style={style}
      {...rest}
    >
      <label className={styles.label} htmlFor={inputId}>
        {label}
      </label>
      <InputElement
        className={styles.input}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onBlur={onBlur}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        required={required}
        maxLength={maxLength}
        type={multiline ? undefined : type}
        name={name}
        {...(multiline && { minRows })}
      />
      {error && (
        <div className={styles.error} id={errorId} role="alert">
          {error}
        </div>
      )}
    </div>
  );
};
