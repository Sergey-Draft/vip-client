import axios from '../configs/axiosConfigDefault';


export default {
    getPlayers: () => axios.get('players'),
    getHosted: () => axios.get('manager_players')
};

// ,  {
//     headers: {
//       'Authorization': `Bearer ${JSON.parse(authToken)}`
//     }
//   }