import axios from "../configs/axiosConfigDefault";

export default {
  getUsers: () => axios.get("get_users"),
  addUsers: (data: any) => axios.post("add_user", data),
  deleteUser: (data: any) => axios.delete("delete_user", data),
};
