import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

interface RegisterInput {
  email: string;
  password: string;
}

const registerUser = async ({ email, password }: RegisterInput) => {
  const res = await axios.post('http://localhost:5000/api/auth/register', {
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
