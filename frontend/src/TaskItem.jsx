import { useState } from "react";

function TaskItem({ title, priority, onDelete, done=false, toggleDone, updateTitle }) {
  const [editing, setEditing] = useState(false)
  const [newTitle, setNewTitle] = useState(title)

  const startEditing = () => {
    setNewTitle(title)
    setEditing(true)
  }

  const saveTitle = () => {
    if (newTitle.trim() === "") return
    setEditing(false)
    updateTitle(newTitle)
  }

  const cancelEditing = () => {
    setNewTitle(title)
    setEditing(false)
  }

  return (
    <li>
      {editing ?
        <>
          <input
            value={newTitle}
            onChange={(event) => setNewTitle(event.target.value)}
            placeholder="New title"
          />
          <button onClick={saveTitle}>save</button>
          <button onClick={cancelEditing}>cancel</button>
        </>
        :
        title
      } {priority == 'high' ? '🔥' : null} {done ? "✅" : ""}
      <button onClick={() => toggleDone(!done)}>{done ? "Undo" : "Done"}</button>
      <button onClick={onDelete}>Delete</button>
      {!editing && <button onClick={() => setEditing(!editing)}>Edit</button>}
    </li>
  );
}

export default TaskItem;
