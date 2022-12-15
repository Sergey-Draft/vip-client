/* eslint-disable @typescript-eslint/default-param-last */
/* eslint-disable import/prefer-default-export */

import { HostedAction, HostedActionTypes, HostedState } from "../types/hosted";

const initialState: HostedState = {
  hosted: [],
  loading: false,
  error: null,
};

export const hostedReducer = (
  state = initialState,
  action: HostedAction
): HostedState => {
  switch (action.type) {
    case  HostedActionTypes.FETCH_HOSTED_PLAYERS:
      return { loading: true, error: null, hosted: [] };
    case HostedActionTypes.FETCH_HOSTED_SUCCESS:
      return { loading: false, error: null, hosted: action.payload };
    case HostedActionTypes.FETCH_HOSTED_ERROR:
      return { loading: false, error: action.payload, hosted: [] };
    default:
      return state;
  }
};
