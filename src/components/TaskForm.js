import React, { useState } from "react";
import { useDispatch } from "react-redux";
// You can use the action creator:
import { addTask } from "../store";

function TaskForm() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    // Using the action creator:
    dispatch(addTask(text.trim()));

    // Or without action creator:
    // dispatch({
    //   type: "ADD_TASK",
    //   payload: { id: Date.now(), text: text.trim() },
    // });

    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <div className="input-group">
        <input
          type="text"
          className="form-control"
          placeholder="Enter a new task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">
          Add Task
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
