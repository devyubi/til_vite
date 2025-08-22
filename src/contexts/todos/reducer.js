import { ACTIONS } from "./constants";

export function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      return { todos: [action.payload, ...state.todos] };
    case "EDIT":
      return {
        todos: state.todos.map(item =>
          item.id === action.payload.id
            ? { ...item, title: action.payload.title }
            : item,
        ),
      };
    case "DELETE":
      return {
        todos: state.todos.filter(item => item.id !== action.payload.id),
      };
    case "TOGGLE":
      return {
        todos: state.todos.map(item =>
          item.id === action.payload.id
            ? { ...item, completed: !item.completed }
            : item,
        ),
      };
    default:
      return state;
  }
}
