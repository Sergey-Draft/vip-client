import axios from 'axios';

// axios default config
axios.defaults.baseURL = `https://acit.by/`;
// axios.defaults.headers.post['Content-Type'] = 'application/json-rpc';
// axios.defaults.headers.post['Access-Control-Allow-Origin'] = '*';
// axios.defaults.withCredentials = true;

// global error handling

// axios.interceptors.response.use(
//     (response) => response,
//     (error) => {
//         console.error(error.response.message || 'Ошибка доступа');
//         return Promise.reject(error);
//     }
// );

export default axios;