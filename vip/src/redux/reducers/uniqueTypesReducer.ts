/* eslint-disable @typescript-eslint/default-param-last */
/* eslint-disable import/prefer-default-export */

import { EntitiesAction, EntitiesActionTypes, EntitiesState } from "../types/entities";

const initialState: EntitiesState = {
  managers: [],
  loading: false,
  error: null,
};

export const uniqueTypesReducer = (
  state = initialState,
  action: EntitiesAction
): EntitiesState => {
  switch (action.type) {
    case EntitiesActionTypes.FETCH_ENTITIES:
      return { loading: true, error: null, managers: [] };
    case EntitiesActionTypes.FETCH_ENTITIES_SUCCESS:
      return { loading: false, error: null, managers: action.payload };
    case EntitiesActionTypes.FETCH_ENTITIES_ERROR:
      return { loading: false, error: action.payload, managers: [] };
    default:
      return state;
  }
};
