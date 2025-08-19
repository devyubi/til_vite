# useState 상태

## 폴더 및 파일 구조

- /src/components 폴더
- /src/components/todos 파일 생성

- /src/components/todos/TodoWrite.jsx 파일 생성

```jsx
import { useState } from "react";

const TodoWrite = ({ handleTodoAdd }) => {
  const [title, setTitle] = useState("");
  const handleKeyDown = e => {
    if (e.key === "Enter") {
      handleSave();
    }
  };
  const handleSave = () => {
    if (title.trim()) {
      const newTodo = {
        id: Date.now().toString(),
        title: title,
        completed: false,
      };
      handleTodoAdd(newTodo);
      setTitle("");
    }
  };

  return (
    <div>
      <input
        type="text"
        value={title}
        onChange={e => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleSave}>등록</button>
    </div>
  );
};

export default TodoWrite;
```

- /src/components/todos/TodoList.jsx 파일 생성

```jsx
import { useState } from "react";
import TodoItem from "./TodoItem";

const TodoList = ({
  todos,
  editId,
  setEditId,
  handleTodoEdit,
  handleTodoDelete,
  handleTodoToggle,
}) => {
  // 어느 ID 를 편집 중인지 보관하기
  // const [editId, setEditId] = useState(null);
  // 현재 편집을 시작했는지
  const onEdit = id => {
    setEditId(id);
  };
  // 현재 편집을 취소했는지
  const onCancel = () => {
    setEditId(null);
  };
  // 현재 편집을 완료 (종료) 후 저장 했는지
  const onSaveEdit = (id, newTitle) => {
    handleTodoEdit(id, newTitle);
    setEditId(null);
  };
  // 누가 toggle 했는지 처리 (수정 중 토글 버튼 )
  const onToggle = id => {
    handleTodoToggle(id);
    if (editId === id) {
      setEditId(null);
    }
  };
  // 삭제 했을 때
  const onDelete = id => {
    handleTodoDelete(id);
    if (editId === id) {
      setEditId(null);
    }
  };

  return (
    <div>
      <h2>할 일 목록</h2>
      <div>
        <ul>
          {todos.map(item => (
            <TodoItem
              key={item.id}
              todo={item}
              // 아래는 true 아니면 false 로 전달 (한개라도 클릭 될 시 나머지 false)
              isEdit={item.id === editId}
              onEdit={onEdit}
              onCancel={onCancel}
              onSaveEdit={onSaveEdit}
              onDelete={onDelete}
              onToggle={onToggle}
            />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TodoList;
```

- /src/components/todos/TodoItem.jsx 파일 생성

```jsx
import { useEffect, useState } from "react";

const TodoItem = ({
  todo,
  isEdit,
  onEdit,
  onCancel,
  onSaveEdit,
  onDelete,
  onToggle,
}) => {
  // 1. 현재 수정 상태. 즉 , Edit 인지 아닌지로 구분
  const [editTitle, setEditTitle] = useState(todo.title);

  // isEdit 이 true 이면 계속 업데이트
  // isEdit 이 true 이면 todo.title 을 계속 업데이트
  useEffect(() => {
    if (isEdit) {
      setEditTitle(todo.title);
    }
  }, [isEdit, todo.title]);

  // 수정
  const handleEdit = () => {
    onEdit(todo.id);
  };
  // 저장
  const handleEditSave = () => {
    if (editTitle.trim()) {
      // 실제로 todos 의 목록애 업데이트 진행
      onSaveEdit(todo.id, editTitle);
    }
  };

  // 취소
  const hadleEditCancle = () => {
    // 취소 시 원본 데이터로 다시 복구
    onCancel(todo.title);
  };

  // 삭제
  const handleEditDelete = () => {
    onDelete(todo.id);
    // console.log(todo.id, "번이 삭제되었습니다");
  };

  // Enter키
  const handleEditKeyDown = e => {
    if (e.key === "Enter") {
      handleEditSave();
    }
  };

  // 할 일 완료 여부를 바꿔주는 용도
  const handleToggle = () => {
    onToggle(todo.id);
    // console.log(todo.id, "번의 completed 가 변경됨");
  };

  // style css
  const liStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: todo.completed ? "gray" : "red",
  };

  const titleStyle = {
    textDecoration: todo.completed ? "line-through" : "none",
  };

  return (
    <li style={liStyle}>
      {isEdit ? (
        <>
          <input
            type="text"
            value={editTitle}
            onChange={e => setEditTitle(e.target.value)}
            onKeyDown={handleEditKeyDown}
          />
          <button onClick={handleEditSave}>저장</button>
          <button onClick={hadleEditCancle}>취소</button>
        </>
      ) : (
        <>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
          />
          <span style={titleStyle}>{todo.title}</span>
          <button onClick={handleEdit}>수정</button>
          <button onClick={handleEditDelete}>삭제</button>
        </>
      )}
    </li>
  );
};

export default TodoItem;
```
