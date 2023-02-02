/* eslint-disable @typescript-eslint/no-explicit-any */
import { Dispatch } from "react";

import { managementUsersApi } from "../../api";
import {
  ManagementUsersAction,
  ManagementUsersActionTypes,
} from "../types/managementUsers";

export const getUsers =
  () => async (dispatch: Dispatch<ManagementUsersAction>) => {
    try {
      dispatch({ type: ManagementUsersActionTypes.GET_USERS });
      const response = await managementUsersApi.getUsers();
      dispatch({
        type: ManagementUsersActionTypes.GET_USERS_SUCCESS,
        payload: response.data,
      });
    } catch (e) {
      dispatch({
        type: ManagementUsersActionTypes.GET_USERS_ERROR,
        payload: "Error in loading users",
      });
    }
  };

export const addUsers =
  (infoAboutUser: any) => async (dispatch: Dispatch<ManagementUsersAction>) => {
    try {
      dispatch({
        type: ManagementUsersActionTypes.SEND_USERS,
        // payload: infoAboutUser,
      });
      const response = await managementUsersApi.addUsers(infoAboutUser);
      dispatch({
        type: ManagementUsersActionTypes.SEND_USERS_SUCCESS,
        payload: response.data,
      });
    } catch (e) {
      dispatch({
        type: ManagementUsersActionTypes.SEND_USERS_ERROR,
        payload: "Error in adding users",
      });
    }
  };

export const deleteUser =
  (deleteUserInfo: any) =>
  async (dispatch: Dispatch<ManagementUsersAction>) => {
    try {
      dispatch({
        type: ManagementUsersActionTypes.DELETE_USER,
        payload: deleteUserInfo,
      });
      const response = await managementUsersApi.deleteUser(deleteUserInfo);
      dispatch({
        type: ManagementUsersActionTypes.DELETE_USER_SUCCESS,
        payload: deleteUserInfo,
      });
    } catch (e) {
      dispatch({
        type: ManagementUsersActionTypes.DELETE_USER_ERROR,
        payload: "Error in delete user",
      });
    }
  };
