/* eslint-disable @typescript-eslint/dot-notation */
// do not delete rule dot-notation for this file. Axios config not working

import axios from "axios";

axios.defaults.baseURL = "https://acrm.vip/api/v1/";
axios.defaults.headers.post["Content-Type"] = "application/json";
axios.defaults.withCredentials = true;

export const setAuthToken = (token: any) => {
  if (token) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else delete axios.defaults.headers.common["Authorization"];
};


// global error handling
axios.interceptors.response.use(
  (response) => response,
  (error) => {
      switch (error.response?.status) {
        case 401:
          localStorage.removeItem("acrm-vip-user");
          localStorage.removeItem("acrm-vip-user-password");
          localStorage.removeItem("jwt");
          window.location.pathname = "/app/session-closed"
          console.error(error.response?.data.message || "session is closed");
          break;
        default:
          console.error(
            error.response?.data.message || "Ошибка получения данных"
          );
          console.log(error);
          break;
      }
    return Promise.reject(error);
  }
);

export default axios;
