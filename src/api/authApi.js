import axios from 'axios';

export const LoginRequest = async (email, password) => {
  const response = await axios.post(
    'https://todo-redev.onrender.com/api/auth/login',
    { email, password },
  );
  return response.data;
};

export const getMeRequest = async () => {
  const token = localStorage.getItem('token');
  const response = await axios.get(
    'https://todo-redev.onrender.com/api/auth/me',
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return response.data;
};
