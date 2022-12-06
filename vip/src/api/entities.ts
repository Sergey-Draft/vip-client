import {instance} from '../configs/axiosConfigDefault';

export default {
    getManagers: () => instance.get('entities_types/get'),
};