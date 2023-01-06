import axios from '../configs/axiosConfigDefault';

export default {
    getOutliers: () => axios.get('outliers'),
};