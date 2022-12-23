import axios from '../configs/axiosConfigDefault';


export default {
    getPlayers: () => axios.get('get_outliers'),
    getHosted: () => axios.get('manager_players'),
    setManagers: (data) => axios.post('set_manager', data),
    getHistory: (id) => axios.get(`/get_history?id=${id}`)
};
