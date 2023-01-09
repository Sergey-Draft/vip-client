export interface managementUsersState {
  users: any;
  loading: boolean;
  error: null | string;
}

export enum ManagementUsersActionTypes {
  GET_USERS = "GET_USERS",
  GET_USERS_SUCCESS = "GET_USERS_SUCCESS",
  GET_USERS_ERROR = "GET_USERS_ERROR",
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

export type ManagementUsersAction =
  | GetManagementUsersAction
  | GetManagementUsersSuccessAction
  | GetManagementUsersErrorAction;
