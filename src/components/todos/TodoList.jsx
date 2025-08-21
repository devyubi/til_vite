import { useEffect } from "react";
import { useTodos } from "../../context/todos/useTodos";
import TodoItem from "./TodoItem";

const TodoList = ({ onEndEdit, onStartEdit, editId }) => {
  // js 자리
  const { todos } = useTodos();

  // jsx 자리
  return (
    <div className="mt-4 space-y-4">
      <div className="flex justify-between items-center border-b border-neutral-300 pb-2 dark:border-neutral-700">
        <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
          할 일 목록
        </h2>
        <span className="text-sm text-neutral-500 dark:text-neutral-400">
          총 {todos.length}개
        </span>
      </div>

      <div className="space-y-2">
        <ul className="space-y-2">
          {todos.map(item => (
            <TodoItem
              key={item.id}
              todo={item}
              // 하나만 편집이 가능하도록 구성
              editId={editId}
              onStartEdit={onStartEdit}
              onEndEdit={onEndEdit}
            />
          ))}
          {todos.length === 0 && (
            <li className="rounded-xl border border-dashed border-neutral-300 p-6 text-center text-sm text-neutral-500 dark:border-neutral-700 dark:text-neutral-400">
              아직 등록된 할일이 없습니다.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default TodoList;
