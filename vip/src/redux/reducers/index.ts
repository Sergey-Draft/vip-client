/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable import/no-cycle */
/* eslint-disable import/prefer-default-export */
import { combineReducers } from "redux";
import { store } from "../store";
import { userReducer } from "./userReducer";
import { uniqueTypesReducer } from "./uniqueTypesReducer";
import { playersReducer } from "./playersReducer";
import { connectionsReducer } from "./connectionsReducer";

export const rootReducer = combineReducers({
  user: userReducer,
  unique: uniqueTypesReducer,
  players: playersReducer,
  connections: connectionsReducer,
});

// export type RootState = ReturnType<typeof rootReducer>;
export type RootState = ReturnType<typeof store.getState>;
