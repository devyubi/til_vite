import { useState } from "react";
import TodoList from "./components/todos/TodoList";
import TodoWrite from "./components/todos/TodoWrite";
import { useEffect } from "react";

// dummy data
const initalTodos = [
  {
    id: "1",
    title: "할일 1",
    completed: false,
  },
  {
    id: "2",
    title: "할일 2",
    completed: true,
  },
  {
    id: "3",
    title: "할일 3",
    completed: true,
  },
  {
    id: "4",
    title: "할일 4",
    completed: false,
  },
  {
    id: "5",
    title: "할일 5",
    completed: true,
  },
];

function App() {
  // js
  // 1. 할 일 목록 상태 관리
  const [todos, setTodos] = useState([]);

  // 편집 중인 ID를 관리함
  const [editId, setEditId] = useState(null);

  // CRUD
  const handleTodoAdd = newTodo => {
    // 현재 최신 state 를 참조함 (prev를 써도 되고, const arr 써도됨)
    // setTodos(prev => [newTodo, ...prev]);

    const arr = [newTodo, ...todos];
    setTodos(arr);
    // 편집중인 ID 비움
    setEditId(null);
  };
  const handleTodoEdit = (id, title) => {
    const arr = todos.map(item => (item.id === id ? { ...item, title } : item));
    setTodos(arr);
  };
  const handleTodoDelete = id => {
    const arr = todos.filter(item => item.id !== id);
    setTodos(arr);
  };
  const handleTodoToggle = id => {
    const arr = todos.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item,
    );
    setTodos(arr);
  };

  // 2. 실제로 데이터는 DB에서 비동기로 옮김
  useEffect(() => {
    // 추후에 비동기 진행
    setTodos(initalTodos);
  }, []);

  // jsx
  return (
    <div>
      <h1>할 일 앱 서비스</h1>
      <div>
        <TodoWrite handleTodoAdd={handleTodoAdd} />
        <TodoList
          todos={todos}
          editId={editId}
          setEditId={setEditId}
          handleTodoEdit={handleTodoEdit}
          handleTodoDelete={handleTodoDelete}
          handleTodoToggle={handleTodoToggle}
        />
      </div>
    </div>
  );
}

export default App;
