import { instance } from "../configs/axiosConfigDefault";

export default {
  getConnections: () => instance.get("get_connections"),
  testConnections: (data: any) => instance.post("test_connection", data),
  saveConnections: (data: any) => instance.post("save_connection", data),
};
