import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faPenToSquare } from "@fortawesome/free-solid-svg-icons";

const Todo = ({ task, deleteTodo, toggleEdit, toggleComplete }) => {
  return (
    <div className="Todo">
      <p
        className={task.completed ? "completed" : ""}
        onClick={() => toggleComplete(task.id)}
      >
        {task.task}
      </p>

      <div className="icons">
        <FontAwesomeIcon
          icon={faPenToSquare}
          className="edit-icon"
          onClick={() => toggleEdit(task.id)}
        />
        <FontAwesomeIcon
          icon={faTrash}
          className="delete-icon"
          onClick={() => deleteTodo(task.id)}
        />
      </div>
    </div>
  );
};

export default Todo;
