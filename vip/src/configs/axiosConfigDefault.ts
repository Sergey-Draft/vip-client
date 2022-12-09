/* eslint-disable @typescript-eslint/dot-notation */
// do not delete rule dot-notation for this file. Axios config not working

import axios from 'axios';

axios.defaults.baseURL = 'https://acit.by/api/v1/';
// axios.defaults.headers.post["Content-Type"] = "application/x-www-form-urlencoded";
axios.defaults.withCredentials = true;


export const setAuthToken = (token: any) => {
    if (token) {
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }
    else
        delete axios.defaults.headers.common["Authorization"];
 }



// global error handling
axios.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error(error.response.message || 'Ошибка доступа');
        
        return Promise.reject(error);
    }
);

export default axios;