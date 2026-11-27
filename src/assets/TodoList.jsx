
import { useState } from "react";

function TodoList() {

  const [task, setTask] = useState("");

  const [todos, setTodos] = useState([]);

  // Add Task
  const addTask = () => {

    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false
    };

    setTodos([...todos, newTodo]);

    setTask("");
  };

  // Complete Task
  const completeTask = (id) => {

    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Delete Task
  const deleteTask = (id) => {

    setTodos(
      todos.filter((todo) => todo.id !== id)
    );
  };

  return (
    <div className="todo-container">

      <h1>My Todo List</h1>

      <div className="input-section">

        <input
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>
          Add Task
        </button>

      </div>

      <h3>Total Tasks: {todos.length}</h3>

      <ul>
        {todos.map((todo) => (

          <li key={todo.id}>

            <span
              onClick={() => completeTask(todo.id)}
              className={todo.completed ? "completed" : ""}
            >
              {todo.text}
            </span>

            <button onClick={() => deleteTask(todo.id)}>
              Delete
            </button>

          </li>

        ))}
      </ul>

    </div>
  );
}

export default TodoList;
