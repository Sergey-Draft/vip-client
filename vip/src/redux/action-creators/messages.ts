import { Dispatch } from "react";
import { messagesApi } from "../../api";
import { HistoryAction, HistoryActionTypes } from "../types/messages";

/* eslint-disable import/prefer-default-export */

export const fetchHistory = (id: string) => async (dispatch: Dispatch<HistoryAction>) => {
  try {
    dispatch({ type: HistoryActionTypes.FETCH_HISTORY });
    const response = await messagesApi.getHistory(id)
      dispatch({
        type: HistoryActionTypes.FETCH_HISTORY_SUCCESS  ,
        payload: response.data,
      });

  } catch (e) {
    dispatch({ type: HistoryActionTypes.FETCH_HISTORY_ERROR , payload: "History loading error" });
  }
};


export const sendMsg = (messenger: string, message:any) => async (dispatch: Dispatch<HistoryAction>) => {
    const response = await messagesApi.sendMsg(messenger, message)
    console.log(response)
    dispatch({ type: HistoryActionTypes.UPDATE_HISTORY, payload: response.data });


};