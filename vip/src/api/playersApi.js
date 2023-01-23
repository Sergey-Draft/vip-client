import axios from '../configs/axiosConfigDefault';


export default {
    getPlayers: () => axios.get('all_players'),
    getHosted: () => axios.get('manager_players'),
    setManagers: (data) => axios.post('set_manager', data),
    getHistory: (id) => axios.get(`/get_history?id=${id}`),
    addComment: (comment) => axios.post('add_comment', comment),
    searchID: (id) => axios.get(`search?id=${id}`)
};
