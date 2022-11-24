import axios from '../configs/axiosConfigDefault';

export default {
    login: (data) => axios.post("/auth_email", {
        "jsonrpc": "2.0",
        "id": 2,
        "method": "auth_email",
        "params": data
    }),
};