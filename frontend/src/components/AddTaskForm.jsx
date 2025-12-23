import { useState } from "react";

export default function AddTaskForm({ task, onSave }) {
  const [form, setForm] = useState(
    task || { title: "", description: "", priority: "medium", dueDate: "" }
  );

  return ( 
   <div className="add-task-form">
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(form);
      }}
    >
      <input
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />
      <input
        type="date"
        value={form.dueDate}
        onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
        required
      />
      <select className="priority-select"
        value={form.priority}
        onChange={(e) => setForm({ ...form, priority: e.target.value })}
      >
        <option>low</option>
        <option>medium</option>
        <option>high</option>
      </select>
      <button className="save-button" type="submit">Save</button>
    </form>
    </div>
  );
}
