export interface ManagementUsersState {
  users: any;
  loading: boolean;
  error: null | string;
  password: null | string;
}

export enum ManagementUsersActionTypes {
  GET_USERS = "GET_USERS",
  GET_USERS_SUCCESS = "GET_USERS_SUCCESS",
  GET_USERS_ERROR = "GET_USERS_ERROR",
  SEND_USERS = "SEND_USERS",
  SEND_USERS_SUCCESS = "SEND_USERS_SUCCESS",
  SEND_USERS_ERROR = "SEND_USERS_ERROR",
  DELETE_USER = "DELETE_USER",
  DELETE_USER_SUCCESS = "DELETE_USER_SUCCESS",
  DELETE_USER_ERROR = "DELETE_USER_ERROR",
}

interface GetManagementUsersAction {
  type: ManagementUsersActionTypes.GET_USERS;
}

interface GetManagementUsersSuccessAction {
  type: ManagementUsersActionTypes.GET_USERS_SUCCESS;
  payload: any[];
}

interface GetManagementUsersErrorAction {
  type: ManagementUsersActionTypes.GET_USERS_ERROR;
  payload: string;
}

interface SendUserAction {
  type: ManagementUsersActionTypes.SEND_USERS;
}

interface SendUserSuccessAction {
  type: ManagementUsersActionTypes.SEND_USERS_SUCCESS;
  payload: any;
}

interface SendUserErrorAction {
  type: ManagementUsersActionTypes.SEND_USERS_ERROR;
  payload: string;
}

interface DeleteUserAction {
  type: ManagementUsersActionTypes.DELETE_USER;
  payload: any;
}

interface DeleteUserSuccessAction {
  type: ManagementUsersActionTypes.DELETE_USER_SUCCESS;
  payload: any;
}

interface DeleteUserErrorAction {
  type: ManagementUsersActionTypes.DELETE_USER_ERROR;
  payload: string;
}

export type ManagementUsersAction =
  | GetManagementUsersAction
  | GetManagementUsersSuccessAction
  | GetManagementUsersErrorAction
  | SendUserErrorAction
  | SendUserSuccessAction
  | SendUserAction
  | DeleteUserAction
  | DeleteUserSuccessAction
  | DeleteUserErrorAction;
