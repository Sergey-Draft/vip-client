export interface HostedState {
  hosted: any[];
  loading: boolean;
  error: string | null;
}

export enum HostedActionTypes {
  FETCH_HOSTED_PLAYERS = 'FETCH_HOSTED_PLAYERS',
  FETCH_HOSTED_SUCCESS = 'FETCH_HOSTED_SUCCESS',
  FETCH_HOSTED_ERROR = 'FETCH_HOSTED_ERROR',
}


interface FetchHostedAction {
  type: HostedActionTypes.FETCH_HOSTED_PLAYERS
}

interface FetchHostedActionSucces {
  type: HostedActionTypes.FETCH_HOSTED_SUCCESS;
  payload: [];
  
}

interface FetchHostedActionError {
  type: HostedActionTypes.FETCH_HOSTED_ERROR;
  payload: string;
}

export type HostedAction = FetchHostedAction | FetchHostedActionSucces | FetchHostedActionError