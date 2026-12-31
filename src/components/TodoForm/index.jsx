import React, { useState } from "react";

function TodoForm(props) {
  const [input, setInput] = useState("");

  const handleChange = (e) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    props.onSubmit({
      id: Math.floor(Math.random() * 10000),
      Text: input,
    });
    setInput("");
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="text"
        placeholder="add a todo.."
        className="todo-input"
        value={input}
        onChange={handleChange}
      />
      <button className="todo-btn">add todo</button>
    </form>
  );
}

export default TodoForm;
