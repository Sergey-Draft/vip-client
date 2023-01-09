import axios from "../configs/axiosConfigDefault";

export default {
  getUsers: () => axios.get("get_users"),
  addUsers: (data: any) => axios.post("add_users", data),
};
