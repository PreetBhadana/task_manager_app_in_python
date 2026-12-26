import TaskItem from "./TaskItem.jsx";
import HeaderComponent from "./Header.jsx";
import { useEffect, useState } from "react";
import AddTaskForm from "./AddTaskForm.jsx";

function App() {
  const [visible, setVisible] = useState(false);
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadTasks() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("http://localhost:8000/tasks");
      if (!response.ok) {
        throw new Error("The backend sent an error");
      }
      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError("Could not load tasks. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function addTask(title, priority) {
    try {
      const response = await fetch("http://localhost:8000/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title, priority: priority }),
      });
      if (!response.ok) {
        throw new Error("The backend sent an error");
      }
      await loadTasks();
    } catch (err) {
      setError("Could not add the task.");
    }
  }

  async function deleteTask(id) {
    try {
      const response = await fetch(`http://localhost:8000/tasks/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("The backend sent an error");
      }
      await loadTasks();
    } catch (err) {
      setError("Could not delete the task.");
    }
  }

  async function updateTask(id, changes) {
    try {
      const response = await fetch(`http://localhost:8000/tasks/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(changes),
      });
      if (!response.ok) {
        throw new Error("The backend sent an error");
      }
      await loadTasks();
    } catch (err) {
      setError("Could not update the task.");
    }
  }

  const toggleDone = (id, data) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, done: data }
          : task
      )
    );
    updateTask(id, {done: data})
  }

  return (
    <div>
      <HeaderComponent name={"Preet"} show={visible} setShow={setVisible} tasks={tasks} loading={loading} error={error}/>
      <button onClick={loadTasks}>Reload</button>

      <AddTaskForm onAdd={addTask} />

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && tasks.length === 0 && <p>No tasks yet</p>}
      {visible && !error &&
        <ul>
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              title={task.title}
              priority={task.priority}
              onDelete={() => deleteTask(task.id)}
              done={task.done}
              toggleDone={(data) => toggleDone(task.id, data)}
              updateTitle={(data) => updateTask(task.id, {title: data})}
            />
          ))}
        </ul>
      }
    </div>
  );
}

export default App;
