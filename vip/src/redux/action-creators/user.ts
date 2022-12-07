import { Dispatch } from "react";
import axios from "axios";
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
    dispatch({
      type: UserActionTypes.FETCH_USERS_ERROR,
      payload: "Error loading users",
    });
  }
};

// export const postFakeData = (formData) => async (dispatch: Dispatch<UserAction>) => {
//   try {
//     dispatch({ type: UserActionTypes.FETCH_USERS });
//     const response = await axios.post(
//       "https://jsonplaceholder.typicode.com/users"(formData)
//     );
//     dispatch({
//       type: UserActionTypes.FETCH_USERS_SUCCESS,
//       payload: response.data,
//     });
//   } catch (e) {
//     dispatch({ type: UserActionTypes.FETCH_USERS_ERROR, payload: "Error loading users" });
//   }
// };

// export const sendConnections =
//   (formData: any) => async (dispatch: Dispatch<ConnectionsAction>) => {
//     try {
//       dispatch({
//         type: ConnectionsActionTypes.SEND_CONNECTIONS,
//       });
//       const response = await connectionsApi.saveConnections(formData);
//       console.log("formData CREATOR", formData);
//       dispatch({
//         type: ConnectionsActionTypes.SEND_CONNECTIONS_SUCCESS,
//         payload: response.data,
//       });
//     } catch (e) {
//       dispatch({
//         type: ConnectionsActionTypes.FETCH_CONNECTIONS_ERROR,
//         payload: "Error loading connections",
//       });
//     }
//   };
