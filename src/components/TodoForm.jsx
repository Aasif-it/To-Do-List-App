import { useState } from "react";

const TodoForm = ({ addTodo }) => {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    addTodo(value);
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit} className="TodoForm">
      <input
        type="text"
        className="input-todo"
        placeholder="Write your task..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button className="submit-btn" type="submit">
        Add
      </button>
    </form>
  );
};

export default TodoForm;
