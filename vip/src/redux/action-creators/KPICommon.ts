import { Dispatch } from "react";
import { KPICommonAction, KPICommonActionTypes } from "../types/KPICommon";
import { KPIApi } from "../../api";

/* eslint-disable import/prefer-default-export */

export const fetchKPICommon =
  () => async (dispatch: Dispatch<KPICommonAction>) => {
    try {
      dispatch({ type: KPICommonActionTypes.FETCH_KPI_COMMON });
      const response = await KPIApi.getKPIDashboard();
      dispatch({
        type: KPICommonActionTypes.FETCH_KPI_COMMON_SUCCESS,
        payload: response.data.reverse(),
      });
    } catch (e) {
      dispatch({
        type: KPICommonActionTypes.FETCH_KPI_COMMON_ERROR,
        payload: "KPI data loading error",
      });
    }
  };
