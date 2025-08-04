import { useState } from "react";
import { useTodoForm } from "@/hooks/useTodoForm";
import { FiPlus, FiX } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const TodoForm = () => {
  const { form, handleChange, handleTagAdd, handleTagRemove, resetForm } = useTodoForm();
  const [tagInput, setTagInput] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const existingTodos = JSON.parse(localStorage.getItem("todos") || "[]");

    const newTodo = {
      id: Date.now(),
      title: form.title,
      description: form.description,
      completed: false,
      category: { id: Date.now(), name: form.category },
      tags: form.tags.map((tag, index) => ({ id: index + 1, name: tag })),
    };

    const updatedTodos = [...existingTodos, newTodo];
    localStorage.setItem("todos", JSON.stringify(updatedTodos));

    resetForm();
    setTagInput("");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6"
      >
        <h1 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6 text-center sm:text-left">
          Add Todos
        </h1>

        {/* Title & Category */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="What needs to be done"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
            >
              <option value="">Choose category</option>
              <option value="work">Work</option>
              <option value="personal">Personal</option>
            </select>
          </div>
        </div>

        {/* Description & Tags */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Add some details..."
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Add tag</label>
            <div className="flex flex-col sm:flex-row sm:items-center">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                placeholder="Enter tag"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md sm:rounded-r-none sm:rounded-l-md focus:outline-none focus:ring-1 focus:ring-blue-500 mb-2 sm:mb-0"
              />
              <button
                type="button"
                onClick={() => {
                  if (tagInput.trim()) {
                    handleTagAdd(tagInput);
                    setTagInput("");
                  }
                }}
                className="bg-blue-500 text-white px-4 py-2 rounded-md sm:rounded-l-none sm:rounded-r-md hover:bg-blue-600 transition-colors"
              >
                <div className="flex items-center justify-center">
                  <FiPlus className="mr-1" />
                  Add
                </div>
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mt-3">
              {form.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleTagRemove(tag)}
                    className="ml-2 text-gray-500 hover:text-gray-700"
                  >
                    <FiX size={14} />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4">
          <button
            type="submit"
            className="w-full sm:w-auto sm:px-10 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-md font-medium transition-colors"
          >
            SAVE TODOS
          </button>
        </div>
      </form>
    </div>
  );
};

export default TodoForm;
