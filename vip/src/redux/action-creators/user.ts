import { Dispatch } from "react";
import axios from "../../configs/axiosConfigDefault";
import { UserAction, UserActionTypes } from "../types/user";

/* eslint-disable import/prefer-default-export */

export const fetchUsers = () => async (dispatch: Dispatch<UserAction>) => {
  try {
    dispatch({ type: UserActionTypes.FETCH_USERS });
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    );
    dispatch({
      type: UserActionTypes.FETCH_USERS_SUCCESS,
      payload: response.data,
    });
  } catch (e) {
    dispatch({ type: UserActionTypes.FETCH_USERS_ERROR, payload: "Error" });
  }
};
