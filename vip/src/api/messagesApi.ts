import axios from '../configs/axiosConfigDefault';

export default {
    getHistory: (id: string) => axios.get(`/get_history?id=${id}`),
    sendMsg: (messenger: string, data: any) => axios.post(`/send/${messenger}`, data),
};