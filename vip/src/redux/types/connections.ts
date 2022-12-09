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
  TEST_QUERY = "TEST_QUERY",
  TEST_QUERY_SUCCESS = "TEST_QUERY_SUCCESS",
  TEST_QUERY_ERROR = "TEST_QUERY_ERROR",
  SAVE_QUERY = "SAVE_QUERY",
  SAVE_QUERY_SUCCESS = "SAVE_QUERY_SUCCESS",
  SAVE_QUERY_ERROR = "SAVE_QUERY_ERROR",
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
  //   payload: any;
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
  //   payload: any;
}

interface TestQuerySuccessAction {
  type: ConnectionsActionTypes.TEST_QUERY_SUCCESS;
  payload: any;
}

interface TestQueryErrorAction {
  type: ConnectionsActionTypes.TEST_QUERY_ERROR;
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
  | SaveQueryAction
  | SaveQuerySuccessAction
  | SaveQueryErrorAction
  | TestQueryAction
  | TestQuerySuccessAction
  | TestQueryErrorAction;
