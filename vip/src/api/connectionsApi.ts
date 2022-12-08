import axios from "../configs/axiosConfigDefault";

export default {
  getConnections: () => axios.get("get_connections"),
  testConnections: (data: any) => axios.post("test_connections", data),
  saveConnections: (data: any) => axios.post("save_connections", data),
  testQuery: (data: any) => axios.post("test_query", data),
  saveQuery: (data: any) => axios.post("save_query", data),
};
