import axios from 'axios';

// axios default config
axios.defaults.baseURL = 'https://acit.by/api/v1';
axios.defaults.headers.post["Content-Type"] = "application/json";
// axios.defaults.headers.post.Cookie = "st=e35b84fa-af5c-4451-b4e2-663a237d6cbb";
// axios.defaults.headers.post['Access-Control-Allow-Origin'] = '*';
// axios.defaults.withCredentials = true;

// global error handling

axios.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error(error.response.message || 'Ошибка доступа');
        return Promise.reject(error);
    }
);

export default axios;