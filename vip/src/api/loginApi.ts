import axios from '../configs/axiosConfigDefault';


export default {
    AuthMe: (data: any) => axios.post('auth_email',data, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      } ),
    // logout: () => {
    //     return instance.post('auth/logout')
    // }
}