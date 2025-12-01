import { useState } from "react";

const EditTodoForm = ({ editTask, task }) => {
  const [value, setValue] = useState(task.task);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    editTask(task.id, value);
  };

  return (
    <form onSubmit={handleSubmit} className="TodoForm">
      <input
        type="text"
        className="input-todo"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Update task..."
      />
      <button className="submit-btn">Save</button>
    </form>
  );
};

export default EditTodoForm;
