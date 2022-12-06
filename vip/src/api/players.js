import {instance} from '../configs/axiosConfigDefault';

export default {
    getPlayers: () => instance.get('players'),
    getHosted: () => instance.get('users')
};