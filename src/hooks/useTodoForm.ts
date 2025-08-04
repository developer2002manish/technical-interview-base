import { useState } from "react";

export const useTodoForm = (
  initialValues = {
    title: "",
    description: "",
    category: "",
    tags: [] as string[],
  }
) => {
  const [form, setForm] = useState(initialValues);
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleTagAdd = (tag: string) => {
    setForm((prev) => ({
      ...prev,
      tags: [...new Set([...prev.tags, tag.trim()])],
    }));
  };

  const handleTagRemove = (tag: string) => {
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
    }));
  };

  const resetForm = () => setForm(initialValues);

  return {
    form,
    handleChange,
    handleTagAdd,
    handleTagRemove,
    resetForm,
    setForm,
  };
};
