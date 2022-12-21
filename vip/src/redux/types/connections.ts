export interface ConnectionsState {
  connections: any;
  loading: boolean;
  error: null | string;
  answer?: string;
}

export enum ConnectionsActionTypes {
  FETCH_CONNECTIONS = "FETCH_CONNECTIONS",
  FETCH_CONNECTIONS_SUCCESS = "FETCH_CONNECTIONS_SUCCESS",
  FETCH_CONNECTIONS_ERROR = "FETCH_CONNECTIONS_ERROR",

  TEST_CONNECTIONS = "TEST_CONNECTIONS",
  TEST_CONNECTIONS_SUCCESS = "TEST_CONNECTIONS_SUCCESS",
  TEST_CONNECTIONS_ERROR = "TEST_CONNECTIONS_ERROR",

  SEND_CONNECTIONS = "SEND_CONNECTIONS",
  SEND_CONNECTIONS_SUCCESS = "SEND_CONNECTIONS_SUCCESS",
  SEND_CONNECTIONS_ERROR = "SEND_CONNECTIONS_ERROR",

  UPDATE_CONNECTIONS = "UPDATE_CONNECTIONS",
  UPDATE_CONNECTIONS_SUCCESS = "UPDATE_CONNECTIONS_SUCCESS",
  UPDATE_CONNECTIONS_ERROR = "UPDATE_CONNECTIONS_ERROR",

  DELETE_CONNECTIONS = "DELETE_CONNECTIONS",
  DELETE_CONNECTIONS_SUCCESS = "DELETE_CONNECTIONS_SUCCESS",
  DELETE_CONNECTIONS_ERROR = "DELETE_CONNECTIONS_ERROR",

  TEST_QUERY = "TEST_QUERY",
  TEST_QUERY_SUCCESS = "TEST_QUERY_SUCCESS",
  TEST_QUERY_ERROR = "TEST_QUERY_ERROR",

  SAVE_QUERY = "SAVE_QUERY",
  SAVE_QUERY_SUCCESS = "SAVE_QUERY_SUCCESS",
  SAVE_QUERY_ERROR = "SAVE_QUERY_ERROR",

  UPDATE_QUERY = "UPDATE_QUERY",
  UPDATE_QUERY_SUCCESS = "UPDATE_QUERY_SUCCESS",
  UPDATE_QUERY_ERROR = "UPDATE_QUERY_ERROR",

  DELETE_QUERY = "DELETE_QUERY",
  DELETE_QUERY_SUCCESS = "DELETE_QUERY_SUCCESS",
  DELETE_QUERY_ERROR = "DELETE_QUERY_ERROR",
}

interface FetchConnectionsAction {
  type: ConnectionsActionTypes.FETCH_CONNECTIONS;
}

interface FetchConnectionsSuccessAction {
  type: ConnectionsActionTypes.FETCH_CONNECTIONS_SUCCESS;
  payload: any[];
}

interface FetchConnectionsErrorAction {
  type: ConnectionsActionTypes.FETCH_CONNECTIONS_ERROR;
  payload: string;
}

interface SendConnectionsAction {
  type: ConnectionsActionTypes.SEND_CONNECTIONS;
  payload: any;
}

interface SendConnectionsSuccessAction {
  type: ConnectionsActionTypes.SEND_CONNECTIONS_SUCCESS;
  payload: any;
}

interface SendConnectionsErrorAction {
  type: ConnectionsActionTypes.SEND_CONNECTIONS_ERROR;
  payload: string;
}

interface TestConnectionsAction {
  type: ConnectionsActionTypes.TEST_CONNECTIONS;
  // payload: any;
}

interface TestConnectionsSuccessAction {
  type: ConnectionsActionTypes.TEST_CONNECTIONS_SUCCESS;
  payload: any;
}

interface TestConnectionsErrorAction {
  type: ConnectionsActionTypes.TEST_CONNECTIONS_ERROR;
  payload: string;
}

interface UpdateConnectionsAction {
  type: ConnectionsActionTypes.UPDATE_CONNECTIONS;
  payload: any;
}

interface UpdateConnectionsSuccessAction {
  type: ConnectionsActionTypes.UPDATE_CONNECTIONS_SUCCESS;
  payload: any;
}

interface UpdateConnectionsErrorAction {
  type: ConnectionsActionTypes.UPDATE_CONNECTIONS_ERROR;
  payload: string;
}

interface DeleteConnectionsAction {
  type: ConnectionsActionTypes.DELETE_CONNECTIONS;
  payload: any;
}

interface DeleteConnectionsSuccessAction {
  type: ConnectionsActionTypes.DELETE_CONNECTIONS_SUCCESS;
  payload: any;
}

interface DeleteConnectionsErrorAction {
  type: ConnectionsActionTypes.DELETE_CONNECTIONS_ERROR;
  payload: string;
}

interface SaveQueryAction {
  type: ConnectionsActionTypes.SAVE_QUERY;
  //   payload: any;
}

interface SaveQuerySuccessAction {
  type: ConnectionsActionTypes.SAVE_QUERY_SUCCESS;
  payload: any;
}

interface SaveQueryErrorAction {
  type: ConnectionsActionTypes.SAVE_QUERY_ERROR;
  payload: string;
}

interface TestQueryAction {
  type: ConnectionsActionTypes.TEST_QUERY;
  payload: any;
}

interface TestQuerySuccessAction {
  type: ConnectionsActionTypes.TEST_QUERY_SUCCESS;
  payload: any;
}

interface TestQueryErrorAction {
  type: ConnectionsActionTypes.TEST_QUERY_ERROR;
  payload: string;
}

interface UpdateQueryAction {
  type: ConnectionsActionTypes.UPDATE_QUERY;
  payload: any;
}

interface UpdateQuerySuccessAction {
  type: ConnectionsActionTypes.UPDATE_QUERY_SUCCESS;
  payload: any;
}

interface UpdateQueryErrorAction {
  type: ConnectionsActionTypes.UPDATE_QUERY_ERROR;
  payload: string;
}

interface DeleteQueryAction {
  type: ConnectionsActionTypes.DELETE_QUERY;
  payload: any;
}

interface DeleteQuerySuccessAction {
  type: ConnectionsActionTypes.DELETE_QUERY_SUCCESS;
  payload: any;
}

interface DeleteQueryErrorAction {
  type: ConnectionsActionTypes.DELETE_QUERY_ERROR;
  payload: string;
}
export type ConnectionsAction =
  | FetchConnectionsAction
  | FetchConnectionsSuccessAction
  | FetchConnectionsErrorAction
  | TestConnectionsAction
  | TestConnectionsSuccessAction
  | TestConnectionsErrorAction
  | SendConnectionsAction
  | SendConnectionsSuccessAction
  | SendConnectionsErrorAction
  | UpdateConnectionsAction
  | UpdateConnectionsSuccessAction
  | UpdateConnectionsErrorAction
  | DeleteConnectionsAction
  | DeleteConnectionsErrorAction
  | DeleteConnectionsSuccessAction
  | SaveQueryAction
  | SaveQuerySuccessAction
  | SaveQueryErrorAction
  | TestQueryAction
  | TestQuerySuccessAction
  | TestQueryErrorAction
  | UpdateQueryErrorAction
  | UpdateQuerySuccessAction
  | UpdateQueryAction
  | DeleteQueryErrorAction
  | DeleteQuerySuccessAction
  | DeleteQueryAction;
