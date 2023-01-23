/* eslint-disable @typescript-eslint/default-param-last */
/* eslint-disable import/prefer-default-export */
import { HistoryAction, HistoryActionTypes, HistoryState } from "../types/messages";





const sortUserHistory = (source: any) => {
 const keys =  Object.keys(source)
 const outArr: any = []
 const newObj = keys.map(item => source[item].map((history: any) =>
    Object.assign(history, {key: item})
))
return  newObj.flat().sort((a, b) => a.time > b.time ? 1 : -1);
}

const updUserHistory = (source: any) => {
  console.log("source", source)
  // eslint-disable-next-line no-param-reassign
  source.user = "agent"
  // eslint-disable-next-line no-param-reassign
  source.key = source.type
return source
}


const initialState: HistoryState  = {
  history: [],
  loading: false,
  error: null,
};

export const historyReducer = (state = initialState, action: HistoryAction ): HistoryState  => {
  // eslint-disable-next-line no-debugger
  // debugger;
  switch(action.type) {
    case HistoryActionTypes.FETCH_HISTORY :
      return { loading: true, error: null, history: [] };
    case HistoryActionTypes.FETCH_HISTORY_SUCCESS :
      return { loading: false, error: null, history: sortUserHistory(action.payload) };
    case HistoryActionTypes.FETCH_HISTORY_ERROR:
      return { loading: false, error: action.payload, history: [] };
      case HistoryActionTypes.UPDATE_HISTORY:
          return { ...state, history: state.history.concat(updUserHistory(action.payload)) };
    default:
      return state;
  }
}
