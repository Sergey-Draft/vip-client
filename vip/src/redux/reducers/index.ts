/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable import/no-cycle */
/* eslint-disable import/prefer-default-export */
import { combineReducers } from "redux";
import { store } from "../store";
import { hostedReducer } from "./hostedReducer";
import { uniqueTypesReducer } from "./uniqueTypesReducer";
import { playersReducer } from "./playersReducer";
import { connectionsReducer } from "./connectionsReducer";
import { KPICommonReducer } from "./KPICommonReducer";
import { historyReducer } from "./messagesReducer";
import { managementUsersReducer } from "./managementUsersReducer";

export const rootReducer = combineReducers({
  hostedPlayers: hostedReducer,
  unique: uniqueTypesReducer,
  players: playersReducer,
  connections: connectionsReducer,
  KPICommon: KPICommonReducer,
  messages: historyReducer,
  managementUsers: managementUsersReducer,
});

// export type RootState = ReturnType<typeof rootReducer>;
export type RootState = ReturnType<typeof store.getState>;
