export interface KPICommonState {
  KPIData: any[];
  loading: boolean;
  error: null | string;
}

export enum KPICommonActionTypes {
  FETCH_KPI_COMMON = "FETCH_KPI_COMMON",
  FETCH_KPI_COMMON_SUCCESS = "FETCH_KPI_COMMON_SUCCESS",
  FETCH_KPI_COMMON_ERROR = "FETCH_KPI_COMMON_ERROR",
}

interface FetchKPICommonAction {
  type: KPICommonActionTypes.FETCH_KPI_COMMON;
}

interface FetchKPICommonSuccessAction {
  type: KPICommonActionTypes.FETCH_KPI_COMMON_SUCCESS;
  payload: any[];
}

interface FetchKPICommonErrorAction {
  type: KPICommonActionTypes.FETCH_KPI_COMMON_ERROR;
  payload: string;
}

export type KPICommonAction =
  | FetchKPICommonAction
  | FetchKPICommonSuccessAction  
  | FetchKPICommonErrorAction;
