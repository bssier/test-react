import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router';
import { AuthorizationPage } from '../../pages/AuthorizationPage/AuthorizationPage';
import { HomePage } from '../../pages/HomePage/HomePage.tsx';
import { NotFoundPage } from '../../pages/NotFoundPage/NotFoundPage.tsx';

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthorizationPage />} />
        <Route path="/home-page" element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};
