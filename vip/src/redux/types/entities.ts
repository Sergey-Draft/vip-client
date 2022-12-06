export interface EntitiesState {
  managers: any[];
  loading: boolean;
  error: null | string;
}

export enum EntitiesActionTypes {
  FETCH_ENTITIES = "FETCH_ENTITIES",
  FETCH_ENTITIES_SUCCESS = "FETCH_ENTITIES_SUCCESS",
  FETCH_ENTITIES_ERROR = "FETCH_ENTITIES_ERROR",
}

interface FetchEntitiesAction {
  type: EntitiesActionTypes.FETCH_ENTITIES;
}

interface FetchEntitiesSuccessAction {
  type: EntitiesActionTypes.FETCH_ENTITIES_SUCCESS;
  payload: any[];
}

interface FetchEntitiesErrorAction {
  type: EntitiesActionTypes.FETCH_ENTITIES_ERROR;
  payload: string;
}

export type EntitiesAction =
  | FetchEntitiesAction
  | FetchEntitiesSuccessAction  
  | FetchEntitiesErrorAction;
