/* eslint-disable @typescript-eslint/default-param-last */
/* eslint-disable import/prefer-default-export */

import {
  EntitiesAction,
  EntitiesActionTypes,
  EntitiesState,
} from "../types/entities";

const initialState: EntitiesState = {
  roles: [],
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
      return { loading: true, error: null, managers: [], roles: [] };
    case EntitiesActionTypes.FETCH_ENTITIES_SUCCESS:
      return {
        loading: false,
        error: null,
        managers: action.payload,
        roles: [],
      };
    case EntitiesActionTypes.FETCH_ENTITIES_ERROR:
      return {
        loading: false,
        error: action.payload,
        managers: [],
        roles: [],
      };
    case EntitiesActionTypes.FETCH_ENTITIES_ROLE:
      return { loading: true, error: null, roles: [], managers: [] };
    case EntitiesActionTypes.FETCH_ENTITIES_ROLE_SUCCESS:
      return {
        loading: false,
        error: null,
        roles: action.payload,
        managers: [],
      };
    case EntitiesActionTypes.FETCH_ENTITIES_ROLE_ERROR:
      return { loading: false, error: action.payload, roles: [], managers: [] };
    default:
      return state;
  }
};
