/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable import/no-cycle */
/* eslint-disable import/prefer-default-export */
import { combineReducers, AnyAction } from "redux";
import { ThunkDispatch } from "redux-thunk";
import { store } from "../store";
import { userReducer } from "./userReducer";

export const rootReducer = combineReducers({
  userReducer,
});

// export type RootState = ReturnType<typeof rootReducer>;
export type RootState = ReturnType<typeof store.getState>;
