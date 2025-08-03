import axios from 'axios';


const axiosInsctance= axios.create({
  baseURL: 'http://localhost:5000/api',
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