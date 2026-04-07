import axios from "axios"
const httpAxios = axios.create({
    baseURL: 'http://localhost/doan/public/api/',
    timeout: 10000,
    withCredentials: true, 
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
      'Content-Type': 'multipart/form-data',
  },
  });
export default httpAxios;