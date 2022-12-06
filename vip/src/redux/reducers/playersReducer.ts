/* eslint-disable @typescript-eslint/default-param-last */
/* eslint-disable import/prefer-default-export */
import { PlayersAction, PlayersActionTypes, PlayersState } from "../types/players";



const initialState: PlayersState  = {
  players: [],
  loading: false,
  error: null,
};

export const playersReducer = (state = initialState, action: PlayersAction ): PlayersState  => {
  switch(action.type) {
    case PlayersActionTypes.FETCH_PLAYERS :
      return { loading: true, error: null, players: [] };
    case PlayersActionTypes.FETCH_PLAYERS_SUCCESS :
      return { loading: false, error: null, players: action.payload };
    case PlayersActionTypes.FETCH_PLAYERS_ERROR:
      return { loading: false, error: action.payload, players: [] };
    default:
      return state;
  }
}
