import {
  ManagementUsersAction,
  ManagementUsersActionTypes,
  ManagementUsersState,
} from "../types/managementUsers";

/* eslint-disable @typescript-eslint/default-param-last */
const initialState: ManagementUsersState = {
  users: [],
  loading: false,
  error: null,
  password: null,
};

export const managementUsersReducer = (
  state = initialState,
  action: ManagementUsersAction
): ManagementUsersState => {
  switch (action.type) {
    case ManagementUsersActionTypes.GET_USERS:
      return { ...state, loading: true, error: null };
    case ManagementUsersActionTypes.GET_USERS_SUCCESS:
      return {
        ...state,
        users: action.payload,
      };
    case ManagementUsersActionTypes.GET_USERS_ERROR:
      return {
        ...state,
      };
    case ManagementUsersActionTypes.SEND_USERS:
      return { ...state, loading: true, error: null };
    case ManagementUsersActionTypes.SEND_USERS_SUCCESS:
      return {
        ...state,
        users: state.users.concat([action.payload]),
        password: action.payload.password,
      };
    case ManagementUsersActionTypes.SEND_USERS_ERROR:
      return {
        ...state,
      };
    default:
      return state;
  }
};
