import axios from 'axios';



// axios default config
// eslint-disable-next-line import/prefer-default-export
export const instance = axios.create({
    baseURL: 'https://acit.by/api/v1/',
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
})




// global error handling
axios.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error(error.response.message || 'Ошибка доступа');
        return Promise.reject(error);
    }
);