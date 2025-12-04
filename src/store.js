import { createStore } from "redux";

// Initial state
const initialState = {
  tasks: [],
};

// Action types
const ADD_TASK = "ADD_TASK";
const DELETE_TASK = "DELETE_TASK";

// Reducer function
function taskReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };
    case DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
    default:
      return state;
  }
}

// Create the store
const store = createStore(taskReducer);

export default store;

// Optional action creators (not required, but nice):
export const addTask = (text) => ({
  type: ADD_TASK,
  payload: { id: Date.now(), text },
});

export const deleteTask = (id) => ({
  type: DELETE_TASK,
  payload: id,
});
