import { createContext, useContext, useReducer } from "react";

// 1. 초기값 세팅
const initialState = {
  todos: [
    { id: "1", title: "할일 1", completed: false },
    { id: "2", title: "할일 2", completed: true },
    { id: "3", title: "할일 3", completed: true },
    { id: "4", title: "할일 4", completed: false },
    { id: "5", title: "할일 5", completed: true },
  ],
};

// 2. Reducer 함수 생성
// 여기서는 state(현재 상태)와 action(무슨 동작을 할지)을 받아서
//    새로운 state만 반환한다.
function todosReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return {
        ...state,
        todos: [...state.todos, action.payload],
      };
    case "EDIT":
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.id
            ? { ...todo, title: action.payload.title }
            : todo,
        ),
      };
    case "TOGGLE":
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.id
            ? { ...todo, completed: !todo.completed }
            : todo,
        ),
      };
    case "DELETE":
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload.id),
      };
    default:
      return state;
  }
}

// 3. Context 생성
const TodoContext = createContext();

// 4. Provider 생성
export function TodoProvider({ children }) {
  // 5. Reducer 생성
  const [state, dispatch] = useReducer(todosReducer, initialState);

  // 5-1. dispatch를 간편하게 쓰도록 action 전용 함수를 따로 만든다.
  const addTodo = todo => dispatch({ type: "ADD", payload: todo });
  const editTodo = (id, title) =>
    dispatch({ type: "EDIT", payload: { id, title } });
  const toggleTodo = id => dispatch({ type: "TOGGLE", payload: { id } });
  const deleteTodo = id => dispatch({ type: "DELETE", payload: { id } });

  // Provider가 내려줄 값들
  const value = {
    todos: state.todos,
    addTodo,
    editTodo,
    toggleTodo,
    deleteTodo,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

// 6. 커스텀 훅 생성
export function useTodos() {
  return useContext(TodoContext);
}
