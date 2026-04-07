import axios from "axios"
const httpAxios = axios.create({
    baseURL: 'http://localhost/doan/public/api/',
    timeout: 18000,
    headers: {'X-Custom-Header': 'foobar'}
  });
export default httpAxios;