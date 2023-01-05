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
      };
    case ConnectionsActionTypes.SEND_CONNECTIONS_SUCCESS:
      return {
        ...state,
        connections: {
          connections: state.connections.connections.concat([action.payload]),
          datasources: state.connections.datasources,
        },
      };
    case ConnectionsActionTypes.SEND_CONNECTIONS_ERROR:
      return {
        ...state,
        loading: true,
        error: action.payload,
      };
    case ConnectionsActionTypes.UPDATE_CONNECTIONS:
      return {
        ...state,
      };
    case ConnectionsActionTypes.UPDATE_CONNECTIONS_SUCCESS:
      return {
        ...state,
        connections: {
          connections: state.connections.connections.map((item: any) =>
            item.connection_id === action.payload.connection_id
              ? action.payload
              : item
          ),
          datasources: state.connections.datasources,
        },
      };
    case ConnectionsActionTypes.UPDATE_CONNECTIONS_ERROR:
      return {
        ...state,
        loading: true,
        error: action.payload,
      };
    case ConnectionsActionTypes.DELETE_CONNECTIONS:
      return {
        ...state,
      };
    case ConnectionsActionTypes.DELETE_CONNECTIONS_SUCCESS:
      return {
        ...state,
        connections: {
          connections: state.connections.connections.map((item: any) =>
            item.connection_id === action.payload.connection_id
              ? action.payload
              : item
          ),
          datasources: state.connections.datasources,
        },
      };
    case ConnectionsActionTypes.DELETE_CONNECTIONS_ERROR:
      return {
        ...state,
        loading: true,
        error: action.payload,
      };
    case ConnectionsActionTypes.TEST_QUERY:
      return {
        ...state,
      };
    case ConnectionsActionTypes.TEST_QUERY_SUCCESS:
      return {
        ...state,
        answer: action.payload,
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
        connections: {
          connections: state.connections.connections,
          datasources: state.connections.datasources.concat([action.payload]),
        },
      };
    case ConnectionsActionTypes.SAVE_QUERY_ERROR:
      return {
        ...state,
        loading: true,
        error: action.payload,
      };
    case ConnectionsActionTypes.UPDATE_QUERY:
      return {
        ...state,
      };
    case ConnectionsActionTypes.UPDATE_QUERY_SUCCESS:
      return {
        ...state,
        connections: {
          connections: state.connections.connections,
          datasources: state.connections.datasources.map((item: any) =>
            item.function_id === action.payload.function_id
              ? action.payload
              : item
          ),
        },
      };
    case ConnectionsActionTypes.UPDATE_QUERY_ERROR:
      return {
        ...state,
        loading: true,
        error: action.payload,
      };

    case ConnectionsActionTypes.DELETE_QUERY:
      return {
        ...state,
      };
    case ConnectionsActionTypes.DELETE_QUERY_SUCCESS:
      return {
        ...state,
        connections: {
          connections: state.connections.connections,
          datasources: state.connections.datasources.map((item: any) =>
            item.function_id === action.payload.function_id
              ? action.payload
              : item
          ),
        },
      };
    case ConnectionsActionTypes.DELETE_QUERY_ERROR:
      return {
        ...state,
        loading: true,
        error: action.payload,
      };
    default:
      return state;
  }
};
