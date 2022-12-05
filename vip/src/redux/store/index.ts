/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable import/no-cycle */
/* eslint-disable import/prefer-default-export */
import { AnyAction, applyMiddleware, createStore, compose } from "redux";
import thunk, { ThunkDispatch } from "redux-thunk";
import { rootReducer } from "../reducers";

// @ts-ignore
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(
  rootReducer,
  composeEnhancers(applyMiddleware(thunk))
);

type RootReducerType = typeof store.getState; // (globalState: AppStateType) => AppStateType
export type AppStateType = ReturnType<RootReducerType>; // то же ReturnType<typeof store.getState>

export type AppDispatchType = ThunkDispatch<AppStateType, never, AnyAction>;

// @ts-ignore
window.store = store;
export default store;
