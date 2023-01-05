/* eslint-disable @typescript-eslint/no-explicit-any */
import { Dispatch } from "react";
import axios from "axios";
import {
  ConnectionsAction,
  ConnectionsActionTypes,
} from "../types/connections";
import { connectionsApi } from "../../api";

/* eslint-disable import/prefer-default-export */

export const fetchConnections =
  () => async (dispatch: Dispatch<ConnectionsAction>) => {
    try {
      dispatch({ type: ConnectionsActionTypes.FETCH_CONNECTIONS });
      const response = await connectionsApi.getConnections();
      dispatch({
        type: ConnectionsActionTypes.FETCH_CONNECTIONS_SUCCESS,
        payload: response.data,
      });
    } catch (e) {
      dispatch({
        type: ConnectionsActionTypes.FETCH_CONNECTIONS_ERROR,
        payload: "Error loading connections",
      });
    }
  };

export const testConnections =
  (formData: any) => async (dispatch: Dispatch<ConnectionsAction>) => {
    try {
      dispatch({
        type: ConnectionsActionTypes.TEST_CONNECTIONS,
      });
      const response = await connectionsApi.testConnections(formData);
      dispatch({
        type: ConnectionsActionTypes.TEST_CONNECTIONS_SUCCESS,
        payload: response.data,
      });
    } catch (e) {
      dispatch({
        type: ConnectionsActionTypes.TEST_CONNECTIONS_ERROR,
        payload: "Error in test connection",
      });
    }
  };

export const sendConnections =
  (formData: any) => async (dispatch: Dispatch<ConnectionsAction>) => {
    try {
      dispatch({
        type: ConnectionsActionTypes.SEND_CONNECTIONS,
        payload: formData,
      });
      // const response = await axios.post(
      //   "https://jsonplaceholder.typicode.com/posts",
      //   formData
      // );
      const response = await connectionsApi.saveConnections(formData);
      dispatch({
        type: ConnectionsActionTypes.SEND_CONNECTIONS_SUCCESS,
        payload: response.data,
        // payload: formData,
      });
    } catch (e) {
      dispatch({
        type: ConnectionsActionTypes.SEND_CONNECTIONS_ERROR,
        payload: "Error in saving connections",
      });
    }
  };

export const updateConnections =
  (formData: any) => async (dispatch: Dispatch<ConnectionsAction>) => {
    try {
      dispatch({
        type: ConnectionsActionTypes.UPDATE_CONNECTIONS,
        payload: formData,
      });
      // const response = await axios.post(
      //   "https://jsonplaceholder.typicode.com/posts",
      //   formData
      // );
      const response = await connectionsApi.updateConnections(formData);
      dispatch({
        type: ConnectionsActionTypes.UPDATE_CONNECTIONS_SUCCESS,
        payload: response.data,
        // payload: formData,
      });
    } catch (e) {
      dispatch({
        type: ConnectionsActionTypes.UPDATE_CONNECTIONS_ERROR,
        payload: "Error in update connections",
      });
    }
  };

export const deleteConnections =
  (id: any) => async (dispatch: Dispatch<ConnectionsAction>) => {
    try {
      dispatch({
        type: ConnectionsActionTypes.DELETE_CONNECTIONS,
        payload: id,
      });
      // const response = await axios.post(
      //   "https://jsonplaceholder.typicode.com/posts",
      //   formData
      // );
      const response = await connectionsApi.deleteConnections(id);
      dispatch({
        type: ConnectionsActionTypes.DELETE_CONNECTIONS_SUCCESS,
        payload: response.data,
        // payload: formData,
      });
    } catch (e) {
      dispatch({
        type: ConnectionsActionTypes.UPDATE_CONNECTIONS_ERROR,
        payload: "Error in update connections",
      });
    }
  };

export const testQuery =
  (dataQuery: any) => async (dispatch: Dispatch<ConnectionsAction>) => {
    try {
      dispatch({
        type: ConnectionsActionTypes.TEST_QUERY,
        payload: dataQuery,
      });
      const response = await connectionsApi.testQuery(dataQuery);

      dispatch({
        type: ConnectionsActionTypes.TEST_QUERY_SUCCESS,
        payload: response.data,
      });
    } catch (e) {
      dispatch({
        type: ConnectionsActionTypes.TEST_QUERY_ERROR,
        payload: "Error in test query",
      });
    }
  };

export const saveQuery =
  (dataQuery: any) => async (dispatch: Dispatch<ConnectionsAction>) => {
    try {
      dispatch({
        type: ConnectionsActionTypes.SAVE_QUERY,
      });
      const response = await connectionsApi.saveQuery(dataQuery);
      dispatch({
        type: ConnectionsActionTypes.SAVE_QUERY_SUCCESS,
        payload: dataQuery,
      });
    } catch (e) {
      dispatch({
        type: ConnectionsActionTypes.SAVE_QUERY_ERROR,
        payload: "Error in saving query",
      });
    }
  };

export const updateQueries =
  (dataQuery: any) => async (dispatch: Dispatch<ConnectionsAction>) => {
    try {
      dispatch({
        type: ConnectionsActionTypes.UPDATE_QUERY,
        payload: dataQuery,
      });
      const response = await connectionsApi.updateQuery(dataQuery);
      dispatch({
        type: ConnectionsActionTypes.UPDATE_QUERY_SUCCESS,
        payload: response.data,
        // payload: dataQuery,
      });
    } catch (e) {
      dispatch({
        type: ConnectionsActionTypes.UPDATE_QUERY_ERROR,
        payload: "Error in update queries",
      });
    }
  };

export const deleteQuery =
  (id: any) => async (dispatch: Dispatch<ConnectionsAction>) => {
    try {
      dispatch({
        type: ConnectionsActionTypes.DELETE_QUERY,
        payload: id,
      });
      // const response = await axios.post(
      //   "https://jsonplaceholder.typicode.com/posts",
      //   formData
      // );
      const response = await connectionsApi.deleteQuery(id);
      dispatch({
        type: ConnectionsActionTypes.DELETE_QUERY_SUCCESS,
        payload: response.data,
        // payload: formData,
      });
    } catch (e) {
      dispatch({
        type: ConnectionsActionTypes.UPDATE_QUERY_ERROR,
        payload: "Error in update connections",
      });
    }
  };
