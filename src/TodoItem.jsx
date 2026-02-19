import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";

function TodoItem({ id, name, isComplete, onToggle, onDelete }) {
  return (
    <li className="flex items-center gap-4">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={isComplete}
          onChange={() => onToggle(id)}
          className="h-5 w-5"
        />
        <span className={isComplete ? "line-through text-gray-400" : ""}>
          {name}
        </span>
      </label>

      <button
        type="button"
        onClick={() => onDelete(id)}
        className="text-gray-500 hover:text-gray-700"
        title="Delete task"
      >
        <FontAwesomeIcon icon={faTrash} />
      </button>
    </li>
  );
}

export default TodoItem;
