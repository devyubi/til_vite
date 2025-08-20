import { createContext, useReducer } from "react";

import { reducer } from "./reducer";
import { initialState } from "./initialState";
import {
  addnumAction,
  decrementAction,
  incrementAction,
  resetAction,
} from "./actions";

// 5. 하단 수기 작성

// 5-1. context 생성
export const CounterContext = createContext();

// 5-2. provider 생성
export function CounterProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = {
    v: state.count,
    increment: () => dispatch(incrementAction()),
    decrement: () => dispatch(decrementAction()),
    reset: () => dispatch(resetAction()),
    add: a => dispatch(addnumAction(a)),
  };
  return (
    <CounterContext.Provider value={value}>{children}</CounterContext.Provider>
  );
}
