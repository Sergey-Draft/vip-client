export interface PlayersState {
  players: any[];
  loading: boolean;
  error: string | null;
}

export enum PlayersActionTypes {
  FETCH_PLAYERS = 'FETCH_PLAYERS',
  FETCH_PLAYERS_SUCCESS = 'FETCH_PLAYERS_SUCCESS',
  FETCH_PLAYERS_ERROR = 'FETCH_PLAYERS_ERROR',
}


interface FetchPlayersAction {
  type: PlayersActionTypes.FETCH_PLAYERS
}

interface FetchPlayersActionSucces {
  type: PlayersActionTypes.FETCH_PLAYERS_SUCCESS;
  payload: [];
  
}

interface FetchPlayersActionError {
  type: PlayersActionTypes.FETCH_PLAYERS_ERROR;
  payload: string;
}

export type PlayersAction = FetchPlayersAction | FetchPlayersActionSucces | FetchPlayersActionError