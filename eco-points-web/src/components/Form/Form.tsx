import React from 'react';
import type { ReactNode } from 'react';
import styles from './Form.module.scss';

interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  title?: string;
  error?: string | null;
  success?: string | null;
  children: ReactNode;
}

interface FormGroupProps {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

export const Form: React.FC<FormProps> & { Group: React.FC<FormGroupProps> } = ({
  title,
  error,
  success,
  children,
  className = '',
  ...props
}) => {
  return (
    <form className={`${styles.form} ${className}`} {...props}>
      {title && <h2 className={styles.formTitle}>{title}</h2>}
      {error && <div className={styles.errorMessage}>{error}</div>}
      {success && <div className={styles.successMessage}>{success}</div>}
      {children}
    </form>
  );
};

const FormGroup: React.FC<FormGroupProps> = ({
  label,
  htmlFor,
  error,
  children,
  className = '',
}) => (
  <div className={`${styles.formGroup} ${className}`}>
    <label htmlFor={htmlFor}>{label}</label>
    {children}
    {error && <div className={styles.error}>{error}</div>}
  </div>
);

Form.Group = FormGroup;

export default Form;
