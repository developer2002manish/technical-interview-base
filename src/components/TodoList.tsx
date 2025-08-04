import React, { useState } from "react";
import { Todo } from "@/types/models";
import { FiEdit, FiTrash2, FiCheckCircle, FiCircle } from "react-icons/fi";

interface TodoListProps {
  todos: Todo[];
  onToggleComplete: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number) => void;
}

const ITEMS_PER_PAGE = 10;

const TodoList: React.FC<TodoListProps> = ({
  todos,
  onToggleComplete,
  onDelete,
  onEdit,
}) => {
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
  };

  const visibleTodos = todos.slice(0, visibleCount);

  return (
    <div className="space-y-4 mt-6">
      {visibleTodos.map((todo) => (
        <div
          key={todo.id}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border p-4 rounded-md shadow-sm bg-white"
        >
          <div className="flex items-start gap-2">
            <button
              onClick={() => onToggleComplete(todo.id)}
              className="text-blue-500 mt-1"
            >
              {todo.completed ? <FiCheckCircle size={20} /> : <FiCircle size={20} />}
            </button>
            <div>
              <h2 className="font-semibold text-lg">{todo.title}</h2>
              <p className="text-sm text-gray-600">{todo.description}</p>
              <div className="text-xs mt-1 text-gray-500">
                Category: {todo.category.name}
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {todo.tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-2 justify-end">
            <button
              onClick={() => onEdit(todo.id)}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-md flex items-center gap-1"
            >
              <FiEdit size={16} />
              Edit
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md flex items-center gap-1"
            >
              <FiTrash2 size={16} />
              Delete
            </button>
          </div>
        </div>
      ))}

      {/* Load More Button */}
      {visibleCount < todos.length && (
        <div className="flex justify-center mt-4">
          <button
            onClick={handleLoadMore}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default TodoList;
