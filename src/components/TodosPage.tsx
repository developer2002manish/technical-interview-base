import React, { useState, useMemo } from "react";
import SearchTodo from "./SearchTodo";
import TodoList from "./TodoList";
import { Todo } from "@/types/models";

interface Props {
  todos: Todo[];
  onToggleComplete: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number) => void;
}

const TodosPage: React.FC<Props> = ({ todos, onToggleComplete, onDelete, onEdit }) => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const filteredTodos = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return todos;

    return todos.filter((todo) => {
      const titleMatch = todo.title?.toLowerCase().includes(q);
      const categoryMatch = todo.category?.name?.toLowerCase().includes(q);
      const tagMatch = todo.tags?.some((tag) =>
        tag.name?.toLowerCase().includes(q)
      );
      return titleMatch || categoryMatch || tagMatch;
    });
  }, [searchQuery, todos]);

  return (
    <div className="p-4">
      <SearchTodo onSearch={handleSearch} />
      <TodoList
        todos={filteredTodos}
        onToggleComplete={onToggleComplete}
        onDelete={onDelete}
        onEdit={onEdit}
      />
    </div>
  );
};

export default TodosPage;
