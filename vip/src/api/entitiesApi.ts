import axios from '../configs/axiosConfigDefault';

export default {
    getManagers: () => axios.get('entities_types/get'),
};