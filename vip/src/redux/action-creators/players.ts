import { Dispatch } from "react";
import { playersApi } from "../../api";
import { PlayersAction, PlayersActionTypes } from "../types/players";

/* eslint-disable import/prefer-default-export */

export const fetchPlayers = () => async (dispatch: Dispatch<PlayersAction>) => {
  try {
    dispatch({ type: PlayersActionTypes.FETCH_PLAYERS });
    const response = await playersApi.getPlayers()
      dispatch({
        type: PlayersActionTypes.FETCH_PLAYERS_SUCCESS  ,
        payload: response.data,
      });

  } catch (e) {
    dispatch({ type: PlayersActionTypes.FETCH_PLAYERS_ERROR , payload: "Players loading error" });
  }
};
