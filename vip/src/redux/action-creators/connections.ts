/* eslint-disable @typescript-eslint/no-explicit-any */
import { Dispatch } from "react";
import axios from "axios";
import {
  ConnectionsAction,
  ConnectionsActionTypes,
} from "../types/connections";
import getConnections from "../../api/connectionsApi";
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
      console.log("response TEST CONNECTION", response);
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
      });
      // const response = await axios.post(
      //   "https://jsonplaceholder.typicode.com/posts",
      //   formData
      // );
      const response = await connectionsApi.saveConnections(formData);
      console.log("formData SEND CONNECTION", formData);
      console.log("response SEND CONNECTION", response);
      dispatch({
        type: ConnectionsActionTypes.SEND_CONNECTIONS_SUCCESS,
        // payload: response.data,
        payload: formData,
      });
    } catch (e) {
      dispatch({
        type: ConnectionsActionTypes.SEND_CONNECTIONS_ERROR,
        payload: "Error in saving connections",
      });
    }
  };

export const testQuery =
  (dataQuery: any) => async (dispatch: Dispatch<ConnectionsAction>) => {
    try {
      dispatch({
        type: ConnectionsActionTypes.TEST_QUERY,
      });
      // const response = await axios.post(
      //   "https://jsonplaceholder.typicode.com/posts",
      //   formData
      // );
      const response = await connectionsApi.testQuery(dataQuery);
      console.log("dataTESTQuery CREATOR", dataQuery);
      console.log("response TEST_QUERY", response);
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
      // const response = await axios.post(
      //   "https://jsonplaceholder.typicode.com/posts",
      //   formData
      // );
      const response = await connectionsApi.saveQuery(dataQuery);
      console.log("dataSAVEQuery CREATOR", dataQuery);
      console.log("response SAVE_QUERY", response);
      dispatch({
        type: ConnectionsActionTypes.SAVE_QUERY_SUCCESS,
        payload: response.data,
      });
    } catch (e) {
      dispatch({
        type: ConnectionsActionTypes.SAVE_QUERY_ERROR,
        payload: "Error in saving query",
      });
    }
  };
