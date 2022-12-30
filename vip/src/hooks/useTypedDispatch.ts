/* eslint-disable import/prefer-default-export */
/* eslint-disable react-hooks/rules-of-hooks */
import { useDispatch} from "react-redux";
import { AnyAction } from "redux";
import { ThunkDispatch } from "redux-thunk";
import { AppStateType } from "../redux/store";

export const useTypedDispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();
