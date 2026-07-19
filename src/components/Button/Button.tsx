import styles from './Button.module.css';

type ButtonProp = {
  value: string;
  onClick?: () => void;
};

export const Button = ({ value, onClick }: ButtonProp) => {
  return (
    <button className={styles.button} onClick={onClick}>
      {value}
    </button>
  );
};
