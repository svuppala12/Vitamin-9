import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteTask } from "../store";

function TaskList() {
  const tasks = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const handleDelete = (id) => {
    // Using action creator:
    dispatch(deleteTask(id));

    // Or:
    // dispatch({ type: "DELETE_TASK", payload: id });
  };

  if (tasks.length === 0) {
    return <p className="text-muted mb-0">No tasks yet. Add one above!</p>;
  }

  return (
    <ul className="list-group">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="list-group-item d-flex justify-content-between align-items-center"
        >
          <span>{task.text}</span>
          <button
            className="btn btn-sm btn-danger"
            onClick={() => handleDelete(task.id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
