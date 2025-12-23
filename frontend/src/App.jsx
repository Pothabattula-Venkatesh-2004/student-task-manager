import { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./api/taskApi";

import Header from "./components/Header";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import Modal from "./components/Modal";
import AddTaskForm from "./components/AddTaskForm";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [editTask, setEditTask] = useState(null);

  useEffect(() => {
    getTasks().then((res) => setTasks(res.data));
  }, []);

  const filteredTasks = tasks.filter((t) =>
    filter === "all" ? true : filter === "completed" ? t.completed : !t.completed
  );

  return (
    <>
      <Header onAdd={() => setShowModal(true)} />
      <FilterBar filter={filter} setFilter={setFilter} />

      <TaskList
        tasks={filteredTasks}
        onDelete={(id) => {
          deleteTask(id);
          setTasks(tasks.filter((t) => t._id !== id));
        }}
        onToggle={(task) => {
          updateTask(task._id, { completed: !task.completed }).then((res) =>
            setTasks(tasks.map((t) => (t._id === task._id ? res.data : t)))
          );
        }}
        onEdit={(task) => {
          setEditTask(task);
          setShowModal(true);
        }}
      />

      {showModal && (
        <Modal onClose={() => { setShowModal(false); setEditTask(null); }}>
          <AddTaskForm
            task={editTask}
            onSave={(data) => {
              if (editTask) {
                updateTask(editTask._id, data).then((res) =>
                  setTasks(tasks.map((t) => (t._id === res.data._id ? res.data : t)))
                );
              } else {
                createTask(data).then((res) =>
                  setTasks([res.data, ...tasks])
                );
              }
              setShowModal(false);
              setEditTask(null);
            }}
          />
        </Modal>
      )}
    </>
  );
}

export default App;
