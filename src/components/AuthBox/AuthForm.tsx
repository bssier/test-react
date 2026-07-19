import { Input } from '../Input/Input.tsx';
import styles from './AuthForm.module.css';
import { type ChangeEvent, type SubmitEvent, useState } from 'react';
import { Button } from '../Button/Button.tsx';
import { useAuthForm } from '../../hooks/useAuthForm.ts';

export const AuthForm = () => {
  const [formData, setFormData] = useState({ login: '', password: '' });
  const [localError, setLocalError] = useState('');
  const { login, formError } = useAuthForm();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.login.trim() || !formData.password.trim()) {
      setLocalError('Fill in the fields');
      return;
    }
    login(formData);
  };

  return (
    <form className={styles.authForm} onSubmit={handleSubmit}>
      <div className={styles.inputContainer}>
        <label htmlFor="login" className={styles.authLabel}>
          Login
        </label>
        <Input
          type="text"
          placeholder="username"
          id="login"
          name="login"
          onchange={handleChange}
        />
      </div>
      <div className={styles.inputContainer}>
        <label htmlFor="password" className={styles.authLabel}>
          Password
        </label>
        <Input
          type="password"
          id="password"
          name="password"
          onchange={handleChange}
        />
      </div>
      <span className={styles.formError}>{formError || localError}</span>
      <Button value="Submit" />
    </form>
  );
};
