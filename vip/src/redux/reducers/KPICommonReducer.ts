/* eslint-disable @typescript-eslint/default-param-last */
/* eslint-disable import/prefer-default-export */

import { KPICommonAction, KPICommonActionTypes, KPICommonState } from "../types/KPICommon";

const initialState: KPICommonState = {
  KPIData: [],
  loading: false,
  error: null,
};

export const KPICommonReducer = (
  state = initialState,
  action: KPICommonAction
): KPICommonState => {
  switch (action.type) {
    case KPICommonActionTypes.FETCH_KPI_COMMON:
      return { loading: true, error: null, KPIData: [] };
    case KPICommonActionTypes.FETCH_KPI_COMMON_SUCCESS:
      return { loading: false, error: null, KPIData: action.payload.reverse() };
    case KPICommonActionTypes.FETCH_KPI_COMMON_ERROR:
      return { loading: false, error: action.payload, KPIData: [] };
    default:
      return state;
  }
};
