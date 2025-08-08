import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

interface RegisterInput {
  email: string;
  password: string;
}

const registerUser = async ({ email, password }: RegisterInput) => {
  const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
    email,
    password,
  });
  return res.data;
};

export const useRegister = () => {
  return useMutation({
    mutationFn: registerUser,
  });
};
