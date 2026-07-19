import styles from './AuthorizationPage.module.css';
import { AuthForm } from '../../components/AuthBox/AuthForm.tsx';
import { useNavigate } from 'react-router';
import { useEffect } from 'react';
import { cookieService } from '../../services/cookieService.ts';

export const AuthorizationPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = cookieService.getCookie();

    if (token) {
      navigate('/home-page');
    }
  }, []);

  return (
    <div className={styles.authContainer}>
      <h2 className={styles.authHeader}>Authorization</h2>
      <AuthForm />
    </div>
  );
};
