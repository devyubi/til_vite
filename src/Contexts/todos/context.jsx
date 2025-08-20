import { createContext, useReducer } from "react";
import { reducer } from "./reducer";
import { initialState } from "./initialState";
import { addTodo, deleteTodo, editTodo, toggleTodo } from "./actions";

const TodoContext = createContext();

export function TodoProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // action 실행을 해주는 즉, dispatch 해주는 함수를 미리 만들자.
  // Action 전용 함수 action :  { type: 문자열, payload: 값 }
  // const add = todo => dispatch(addTodo(todo));
  // const edit = (id, title) => dispatch(editTodo(id, title));
  // const toggle = id => dispatch(toggleTodo(id));
  // const delete2 = id => dispatch(deleteTodo(id));

  const actions = {
    add: todo => dispatch(addTodo(todo)),
    edit: (id, title) => dispatch(editTodo(id, title)),
    toggle: id => dispatch(toggleTodo(id)),
    remove: id => dispatch(deleteTodo(id)),
  };

  // 외부로 노출할 내용 객체
  const value = {
    todos: state.todos,
    addTodo: actions.add,
    deleteTodo: actions.delete,
    toggleTodo: actions.toggle,
    editTodo: actions.edit,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}
