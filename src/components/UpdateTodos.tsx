import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Todo } from "@/types/models";

const UpdateTodos = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [todo, setTodo] = useState<Todo | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    if (storedTodos) {
      const todos: Todo[] = JSON.parse(storedTodos);
      const selectedTodo = todos.find((t) => t.id === Number(id));
      if (selectedTodo) {
        setTodo(selectedTodo);
        setTitle(selectedTodo.title);
        setDescription(selectedTodo.description);
      }
    }
  }, [id]);

  const handleUpdate = () => {
    if (!todo) return;

    const storedTodos = localStorage.getItem("todos");
    if (storedTodos) {
      const todos: Todo[] = JSON.parse(storedTodos);
      const updatedTodos = todos.map((t) =>
        t.id === todo.id ? { ...t, title, description } : t
      );
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      navigate("/dashboard");
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-8">
      <h2 className="text-xl font-semibold mb-6 text-center">Update Todo</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter new title"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter new description"
          />
        </div>

        <button
          onClick={handleUpdate}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md text-sm"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default UpdateTodos;
