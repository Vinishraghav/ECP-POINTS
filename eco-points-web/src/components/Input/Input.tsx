import React from 'react';
import type { InputHTMLAttributes } from 'react';
import styles from '../Form/Form.module.scss';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  fullWidth?: boolean;
}

const Input: React.FC<InputProps> = ({
  label,
  id,
  error,
  className = '',
  fullWidth = true,
  ...props
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  
  return (
    <div className={`${styles.formGroup} ${fullWidth ? styles.fullWidth : ''} ${className}`}>
      <label htmlFor={inputId}>{label}</label>
      <input
        id={inputId}
        className={`${error ? styles.error : ''}`}
        {...props}
      />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};

export default Input;
