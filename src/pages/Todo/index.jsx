import { useState } from "react";
import style from "./Todo.module.scss";

export default function Todo() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);

  let uniqId = 0;

  const addTodo = () => {
    if (!input.trim()) return;

    setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
    setInput("");
  };

  const handleEnter = (e) => {
    if (e.key === "Enter") addTodo();
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id, e) => {
    e.stopPropagation();
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className={style["todo-container"]}>
      <h1>Todo List App</h1>
      <div className={style["todo-card"]}>
        <div className={style["input-group"]}>
          <input
            value={input}
            type="text"
            onChange={(e) => setInput(e.target.value)}
            placeholder="Create jobs..."
          ></input>
          <button onClick={addTodo}>Add</button>
        </div>
        {todos.length === 0 && (
          <p className={style["empty-text"]}>No jobs avaliable.</p>
        )}
        <ul>
          {todos.map((todo) => (
            <li
              key={todo.id}
              onClick={() => toggleTodo(todo.id)}
              className={todo.completed ? style.completed : ""}
            >
              <span className={style["todo-text"]}>{todo.text}</span>
              <span
                className={style["delete-btn"]}
                onClick={(e) => deleteTodo(todo.id, e)}
              >
                Delete
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
