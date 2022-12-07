import { instance } from "../configs/axiosConfigDefault";

export default {
  getConnections: () => instance.get("get_connections"),
  testConnections: (data) => instance.post("test_connection", data),
  saveConnections: (data) => instance.post("save_connection", data),
};
