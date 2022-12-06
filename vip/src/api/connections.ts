import { instance } from "../configs/axiosConfigDefault";

export default {
  getConnections: () => instance.get("get_connections"),
  testConnections: () => instance.post("test_connection"),
  saveConnections: () => instance.post("save_connection"),
};
