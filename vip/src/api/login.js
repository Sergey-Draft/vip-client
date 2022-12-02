import axios from '../configs/axiosConfigDefault';



export default {
    login: (data) => axios.post("/auth_email", data, {
        mode: "no-cors"
    }),
};