export interface ConnectionsState {
  connections: any[];
  loading: boolean;
  error: null | string;
}

export enum ConnectionsActionTypes {
  FETCH_CONNECTIONS = "FETCH_CONNECTIONS",
  FETCH_CONNECTIONS_SUCCESS = "FETCH_CONNECTIONS_SUCCESS",
  FETCH_CONNECTIONS_ERROR = "FETCH_CONNECTIONS_ERROR",
  SEND_CONNECTIONS = "SEND_CONNECTIONS",
  SEND_CONNECTIONS_SUCCESS = "SEND_CONNECTIONS_SUCCESS",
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

export type ConnectionsAction =
  | FetchConnectionsAction
  | FetchConnectionsSuccessAction
  | FetchConnectionsErrorAction
  | SendConnectionsAction
  | SendConnectionsSuccessAction;
