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
  answer: "Something went wrong, try again",
};

export const connectionsReducer = (
  state = initialState,
  action: ConnectionsAction
): ConnectionsState => {
  // eslint-disable-next-line no-debugger
  // debugger;
  switch (action.type) {
    case ConnectionsActionTypes.FETCH_CONNECTIONS:
      return { ...state, loading: true, error: null };
    case ConnectionsActionTypes.FETCH_CONNECTIONS_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        connections: action.payload,
      };
    case ConnectionsActionTypes.FETCH_CONNECTIONS_ERROR:
      return {
        ...state,
        loading: true,
        error: action.payload,
        connections: [],
      };

    case ConnectionsActionTypes.TEST_CONNECTIONS:
      return {
        ...state,
        loading: true,
      };
    case ConnectionsActionTypes.TEST_CONNECTIONS_SUCCESS:
      return {
        ...state,
        loading: false,
        answer: action.payload,
      };
    case ConnectionsActionTypes.TEST_CONNECTIONS_ERROR:
      return {
        ...state,
        loading: true,
        error: action.payload,
      };
    case ConnectionsActionTypes.SEND_CONNECTIONS:
      return {
        ...state,
        // connections: state.connections.push(action.payload),
        // answer: state.connections,
      };
    case ConnectionsActionTypes.SEND_CONNECTIONS_SUCCESS:
      return {
        ...state,
        connections: {
          connections: state.connections.connections.concat([action.payload]),
          datasources: state.connections.datasources,
        },

        // connections: state.connections.push(action.payload),
        // connections: state.connections.concat([action.payload]),
        // answer: action.payload,
      };
    case ConnectionsActionTypes.SEND_CONNECTIONS_ERROR:
      return {
        ...state,
        loading: true,
        error: action.payload,
      };
    case ConnectionsActionTypes.TEST_QUERY:
      return { ...state };
    case ConnectionsActionTypes.TEST_QUERY_SUCCESS:
      return {
        ...state,
        connections: action.payload.data,
      };
    case ConnectionsActionTypes.TEST_QUERY_ERROR:
      return {
        ...state,
        loading: true,
        error: action.payload,
      };
    case ConnectionsActionTypes.SAVE_QUERY:
      return { ...state };
    case ConnectionsActionTypes.SAVE_QUERY_SUCCESS:
      return {
        ...state,
        connections: action.payload.data,
      };
    case ConnectionsActionTypes.SAVE_QUERY_ERROR:
      return {
        ...state,
        loading: true,
        error: action.payload,
      };
    default:
      return state;
  }
};
