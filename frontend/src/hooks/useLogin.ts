import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

const loginUser = async ({ email, password }: { email: string; password: string }) => {
  try {
    const res = await axios.post('http://localhost:5000/api/auth/login', {
      email,
      password,
    });

    return res.data; 
  } catch (err: any) {
    const message = err.response?.data?.error || 'Identifiants invalides';
    throw new Error(message);
  }
};

export const useLogin = () => {
  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      localStorage.setItem('token', data.token);
    },
  });
};
