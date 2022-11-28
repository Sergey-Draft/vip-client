import axios from '../configs/axiosConfigDefault';

interface LoginType {
    email: string;
    password: string;
}

export default {
    login: (data) => axios.post("/auth_email", data),
};