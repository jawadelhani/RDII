import { useQuery } from '@tanstack/react-query';
import apiClient from '../services/api_client'; 
import { AxiosError } from 'axios';
import ms from 'ms';

const useData = <T>(endpoint: string) =>{
  const api_data = new apiClient<T[]>(endpoint);

  return useQuery<T[], AxiosError>({
    queryKey: [endpoint],
    queryFn: api_data.get,
    staleTime: ms("24h"),
  });
}


export default useData;
