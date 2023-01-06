import { Dispatch } from "react";
import { playersApi } from "../../api";
import { HostedAction, HostedActionTypes } from "../types/hosted";

/* eslint-disable import/prefer-default-export */


export const fetchHostedUsers =
  () => async (dispatch: Dispatch<HostedAction>) => {
    try {
      dispatch({ type: HostedActionTypes.FETCH_HOSTED_PLAYERS });
      const response = await playersApi.getHosted();
      dispatch({
        type: HostedActionTypes.FETCH_HOSTED_SUCCESS,
        payload: response.data,
      });
    } catch (e) {
      dispatch({
        type: HostedActionTypes.FETCH_HOSTED_ERROR,
        payload: "Error loading hosted users",
      });
    }
  };
