import axios from "../configs/axiosConfigDefault";

export default {
  getConnections: () => axios.get("get_connections"),
  testConnections: (data: any) => axios.post("test_connections", data),
  saveConnections: (data: any) => axios.post("save_connections", data),
  updateConnections: (data: any) => axios.post("update_connections", data),
  deleteConnections: (id: any) =>
    axios.get(`/connections/delete_connections?id=${id}`),
  testQuery: (data: any) => axios.post("test_query", data),
  saveQuery: (data: any) => axios.post("send_query", data),
  updateQuery: (data: any) => axios.post("update_query", data),
  deleteQuery: (id: any) => axios.get(`/connections/delete_query?id=${id}`),

  getJivoURL: () => axios.get("get_url_jivosite"),
  removeJivoURL: (url: any) => axios.post("remove_jivosite_url", url),
  // search: (id) => axios.get(`/receivable/search?contract_id=${id}`),
};
