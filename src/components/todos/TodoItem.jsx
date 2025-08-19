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
