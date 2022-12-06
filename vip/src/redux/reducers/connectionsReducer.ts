/* eslint-disable @typescript-eslint/default-param-last */
/* eslint-disable import/prefer-default-export */

import {
  ConnectionsAction,
  ConnectionsActionTypes,
  ConnectionsState,
} from "../types/connections";

const initialState: ConnectionsState = {
  connections: [],
  loading: false,
  error: null,
};

export const connectionsReducer = (
  state = initialState,
  action: ConnectionsAction
): ConnectionsState => {
  switch (action.type) {
    case ConnectionsActionTypes.FETCH_CONNECTIONS:
      return { loading: true, error: null, connections: [] };
    case ConnectionsActionTypes.FETCH_CONNECTIONS_SUCCESS:
      return { loading: false, error: null, connections: action.payload };
    case ConnectionsActionTypes.FETCH_CONNECTIONS_ERROR:
      return { loading: true, error: action.payload, connections: [] };
    case ConnectionsActionTypes.SEND_CONNECTIONS:
      return { loading: true, error: null, connections: [] };
    default:
      return state;
  }
};
