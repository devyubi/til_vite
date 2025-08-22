// 3. export 하고, ACTIONS 를 만듦.
export const ACTIONS = {
  INCRENENT: "INCRENENT",
  DECREMENT: "DECREMENT",
  RESET: "RESET",
  ADDNUM: "ADDNUM",
};
// 3-1. 바꾸고 counterContext.jsx 가서 이렇게 바꿔주기

// function reducer(state, action) {
//   switch (action.type) {
//     case ACTIONS.INCREMENT:
//       return { ...state, count: state.count + 1 };
//     case ACTIONS.DECREMENT:
//       return { ...state, count: state.count - 1 };
//     case ACTIONS.RESET:
//       return { ...state, count: 0 };
//     case ACTIONS.ADDNUM:
//       return { ...state, count: state.count + action.payload };
//     default:
//       return state;
//   }
// }
