export interface HistoryState {
  history: any;
  loading: boolean;
  error: string | null;
}

export enum HistoryActionTypes {
  FETCH_HISTORY = 'FETCH_HISTORY',
  FETCH_HISTORY_SUCCESS = 'FETCH_HISTORY_SUCCESS',
  FETCH_HISTORY_ERROR = 'FETCH_PLAYERS_ERROR',
  UPDATE_HISTORY = 'UPDATE_HISTORY',
}


interface FetchHistoryAction {
  type: HistoryActionTypes.FETCH_HISTORY
}

interface FetchHistoryActionSucces {
  type: HistoryActionTypes.FETCH_HISTORY_SUCCESS;
  payload: [];
  
}

interface FetchHistoryActionError {
  type: HistoryActionTypes.FETCH_HISTORY_ERROR;
  payload: string;
}

interface HistoryActionUpdate {
  type: HistoryActionTypes.UPDATE_HISTORY;
  payload: any;
}

export type HistoryAction = FetchHistoryAction | FetchHistoryActionSucces | FetchHistoryActionError | HistoryActionUpdate