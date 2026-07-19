import styles from './Input.module.css';
import type { ChangeEvent } from 'react';

type InputProps = {
  type: string;
  placeholder?: string;
  id?: string;
  name?: string;
  onchange?: (event: ChangeEvent<HTMLInputElement>) => void;
};

export const Input = ({
  type,
  placeholder,
  id,
  name,
  onchange,
}: InputProps) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={styles.input}
      id={id}
      name={name}
      onChange={onchange}
    />
  );
};
