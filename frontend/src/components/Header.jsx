import React from "react";

const Header = ({ onAdd }) => {
  return (
    <header>
      <h1>Task Manager</h1>
      <button onClick={onAdd}>Add Task</button>
    </header>
  );
};

export default Header;
