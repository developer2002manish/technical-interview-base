import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import SearchTodo from "@/components/SearchTodo";
import TodoList from "@/components/TodoList";
import { Todo } from "@/types/models";

const Dashboard = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  // Load todos from localStorage on initial render
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  const updateLocalStorage = (updatedTodos: Todo[]) => {
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTodos(updatedTodos);
  };

  const handleToggleComplete = (id: number) => {
    const updated = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    updateLocalStorage(updated);
  };

  const handleDelete = (id: number) => {
    const updated = todos.filter((todo) => todo.id !== id);
    updateLocalStorage(updated);
  };

  const handleEdit = (id: number) => {
    navigate(`/updatetodos/${id}`);
  };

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
    <div className="flex flex-col h-screen items-center bg-gray-50">
      <div className="w-full max-w-screen-md px-4 pt-6">
        <SearchTodo onSearch={handleSearch} />
      </div>

      <div className="flex-1 w-full max-w-screen-md overflow-y-auto px-4 pb-6">
        {filteredTodos.length === 0 ? (
          <div className="text-center text-gray-500 mt-10 text-lg">
            No todos match your search. Try a different keyword!
          </div>
        ) : (
          <TodoList
            todos={filteredTodos}
            onToggleComplete={handleToggleComplete}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
