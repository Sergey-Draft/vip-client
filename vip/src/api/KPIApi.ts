import axios from '../configs/axiosConfigDefault';

export default {
    getKPIDashboard: () => axios.get('kpi_dashboard'),
};