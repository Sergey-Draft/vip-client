/* eslint-disable @typescript-eslint/no-explicit-any */
import { Dispatch } from "react";
import axios from "axios";
import {
  ConnectionsAction,
  ConnectionsActionTypes,
} from "../types/connections";
import getConnections from "../../api/connections";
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
      console.log("formData CREATOR", formData);
      console.log("response", response);
      dispatch({
        type: ConnectionsActionTypes.SEND_CONNECTIONS_SUCCESS,
        payload: response.data,
      });
    } catch (e) {
      dispatch({
        type: ConnectionsActionTypes.FETCH_CONNECTIONS_ERROR,
        payload: "Error loading connections",
      });
    }
  };
