import { useState } from 'react';
import { useNavigate } from 'react-router';
import { cookieService } from '../services/cookieService.ts';

type FormData = {
  login: string;
  password: string;
};

export const useAuthForm = () => {
  const [formError, setFormError] = useState('');
  const navigate = useNavigate();

  const login = async (formData: FormData) => {
    setFormError('');

    try {
      const response = await fetch('https://lyrics-api-puce.vercel.app/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        setFormError('Authorization failed try again');
        return;
      }

      const data = await response.json();

      cookieService.setCookie(data.token);
      localStorage.setItem('poems', JSON.stringify(data.poems));

      navigate('/home-page');
    } catch (error) {
      setFormError('Invalid login or password');
    }
  };
  return { login, formError };
};
