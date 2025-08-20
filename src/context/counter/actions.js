import { ACTIONS } from "./constants";

// 4. 수기임. action 정리 (변수에 Action 붙였음)
export const incrementAction = () => ({ type: ACTIONS.INCRENENT });
export const decrementAction = () => ({ type: ACTIONS.DECREMENT });
export const resetAction = () => ({ type: ACTIONS.RESET });
export const addnumAction = a => ({ type: ACTIONS.ADDNUM, payload: a });
