import { Dispatch } from "react";
import { EntitiesAction, EntitiesActionTypes } from "../types/entities";
import { entitiesApi } from "../../api";

/* eslint-disable import/prefer-default-export */

export const fetchEntities =
  () => async (dispatch: Dispatch<EntitiesAction>) => {
    try {
      dispatch({ type: EntitiesActionTypes.FETCH_ENTITIES });
      const response = await entitiesApi.getManagers();
      dispatch({
        type: EntitiesActionTypes.FETCH_ENTITIES_SUCCESS,
        payload: response.data.users,
      });
    } catch (e) {
      dispatch({
        type: EntitiesActionTypes.FETCH_ENTITIES_ERROR,
        payload: "Unique types(managers) loading error",
      });
    }
  };
