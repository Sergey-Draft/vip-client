import axios from '../configs/axiosConfigDefault';

export default {
    getAllPlayers: () => axios.get("/players"),
    getManagers: () => axios.get("/entities-types/get")
};