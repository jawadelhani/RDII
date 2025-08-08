import axios from 'axios';


const axiosInsctance= axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`
});


//all requests will contain the token in the header
axiosInsctance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

class apiClient<T>{
    endpoint: string;

    constructor(endpoint: string) {
        this.endpoint = endpoint;
    }

    get =()=>{
        return axiosInsctance
            .get<T>(this.endpoint )
            .then(res => res.data); 
    }
}

export default apiClient;