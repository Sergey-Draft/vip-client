import {instance} from '../configs/axiosConfigDefault';


export default {
    me: (data: {email:"string", password:"string"}) => instance.post('auth/login', { data }),
    // logout: () => {
    //     return instance.post('auth/logout')
    // }
}