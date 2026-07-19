import Cookies from 'js-cookie';

const COOKIE_OPTIONS = {
  expires: 1,
  secure: true,
};

export const cookieService = {
  setCookie: (token: string) => {
    Cookies.set('token', token, COOKIE_OPTIONS);
  },

  getCookie: () => {
    return Cookies.get('token');
  },

  deleteCookie: () => {
    Cookies.remove('token');
  },
};
