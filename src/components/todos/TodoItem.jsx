import { useEffect, useState, useRef } from "react";
import { useTodos } from "../../context/todos/useTodos";

const TodoItem = ({ todo, editId, onStartEdit, onEndEdit }) => {
  // js 자리
  const { deleteTodo, toggleTodo, editTodo } = useTodos();
  const [editTitle, setEditTitle] = useState(todo.title);

  // 내가 수정중임을 체크함.
  // const [isEdit, setIsEdit] = useState(false);
  const isEdit = todo.id === editId; // true : 편집, false,null:  편집아님

  // 태그 참조
  const inputRef = useRef(null);
  useEffect(() => {
    if (isEdit && inputRef.current) {
      inputRef.current.focus();
      // 커서를 글자에 마지막으로 보내기
      const element = inputRef.current;
      const len = element.value.length;
      try {
        element.setSelectionRange(len, len);
      } catch {
        console.log("에러에요");
      }
    }
  }, [isEdit]);

  // isEdit 이 true 이면 계속 업데이트
  // isEdit 이 true 이면 todo.title 을 계속 업데이트
  useEffect(() => {
    if (isEdit) {
      setEditTitle(todo.title);
    }
  }, [isEdit, todo.title]);

  const handleToggle = () => {
    toggleTodo(todo.id);
  };
  const handleEdit = () => {
    // 편집으로 변경
    onStartEdit(todo.id);
  };
  const handleDelete = () => {
    deleteTodo(todo.id);
    onEndEdit();
  };
  const handleEditKeyDown = e => {
    if (e.key === "Enter") {
      handleEditSave();
    }
  };
  const handleEditSave = () => {
    if (editTitle.trim()) {
      // 실제로 todos 의 목록에 업데이트 진행
      editTodo(todo.id, editTitle);
      onEndEdit();
    }
  };
  const handleEditCancel = () => {
    // 취소했으므로 원본 데이터로 다시 복구
    setEditTitle(todo.title);
    onEndEdit();
  };

  return (
    <li className="flex items-center justify-between gap-3 rounded-xl border p-3 shadow-sm transition hover:shadow-md dark:border-neutral-700 dark:bg-neutral-900">
      {isEdit ? (
        <div className="flex w-full items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={editTitle}
            onChange={e => setEditTitle(e.target.value)}
            onKeyDown={handleEditKeyDown}
            className="flex-1 min-w-0 rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-300 focus:ring-2 focus:ring-brand-200 dark:border-neutral-600 dark:bg-neutral-800 dark:focus:border-brand-300 dark:focus:ring-brand-700"
          />
          <button
            onClick={handleEditSave}
            className="rounded-xl bg-green-500 px-3 py-2 text-sm text-white hover:bg-green-400 transition"
          >
            저장
          </button>
          <button
            onClick={handleEditCancel}
            className="rounded-xl bg-gray-300 px-3 py-2 text-sm text-black hover:bg-gray-200 transition dark:bg-neutral-700 dark:text-white dark:hover:bg-neutral-600"
          >
            취소
          </button>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-2 flex-1">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={handleToggle}
              className="w-4 h-4 accent-brand-500"
            />
            <span
              className={`text-sm ${
                todo.completed
                  ? "line-through text-neutral-400 dark:text-neutral-500"
                  : "text-neutral-900 dark:text-neutral-100"
              }`}
            >
              {todo.title}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleEdit}
              className="text-sm text-blue-500 hover:underline dark:text-blue-400"
            >
              수정
            </button>
            <button
              onClick={handleDelete}
              className="text-sm text-red-500 hover:underline dark:text-red-400"
            >
              삭제
            </button>
          </div>
        </>
      )}
    </li>
  );
};

export default TodoItem;
