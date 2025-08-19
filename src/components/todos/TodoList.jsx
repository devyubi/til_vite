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
