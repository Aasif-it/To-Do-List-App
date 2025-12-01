import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import TodoForm from "./TodoForm";
import Todo from "./Todo";
import EditTodoForm from "./EditTodoForm";

const TodoWrapper = () => {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem("todos");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.log("Storage read error:", error);
      return [];
    }
  });

  // Save todos to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("todos", JSON.stringify(todos));
    } catch (error) {
      console.log("Storage write error:", error);
    }
  }, [todos]);

  // Add Todo
  const addTodo = (task) => {
    setTodos([
      ...todos,
      { id: uuidv4(), task, completed: false, isEditing: false },
    ]);
  };

  // Delete Todo
  const deleteTodo = (id) =>
    setTodos(todos.filter((todo) => todo.id !== id));

  // Toggle Complete
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Toggle Edit Mode
  const toggleEdit = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, isEditing: !todo.isEditing }
          : todo
      )
    );
  };

  // Save Edited Task
  const editTask = (id, newTask) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, task: newTask, isEditing: false }
          : todo
      )
    );
  };

  return (
    <div className="TodoWrapper">
      <h2>Web Development Tasks</h2>

      <TodoForm addTodo={addTodo} />

      <div className="todo-list">
        {todos.map((todo) =>
          todo.isEditing ? (
            <EditTodoForm
              key={todo.id}
              editTask={editTask}
              task={todo}
            />
          ) : (
            <Todo
              key={todo.id}
              task={todo}
              deleteTodo={deleteTodo}
              toggleEdit={toggleEdit}
              toggleComplete={toggleComplete}
            />
          )
        )}
      </div>
    </div>
  );
};

export default TodoWrapper;
