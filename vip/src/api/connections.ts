import { instance } from "../configs/axiosConfigDefault";

export default {
  getConnections: () => instance.get("get_connections"),
  testConnections: (data: any) => instance.post("test_connections", data),
  saveConnections: (data: any) => instance.post("save_connections", data),
  testQuery: (data: any) => instance.post("test_query", data),
  saveQuery: (data: any) => instance.post("save_query", data),
};
