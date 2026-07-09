import { useState } from 'react'

function AddTask(props) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [column, setColumn] = useState('todo')

  function handleSubmit() {
    if (title.trim() === '') {
      return
    }

    const newTask = {
      title: title,
      priority: priority,
      column: column,
    }

    props.onAdd(newTask)
    setTitle('')
    setPriority('Medium')
    setColumn('todo')
  }

  return (
    <div className="modal-overlay">
      <div className="add-task-box">
        <h3 className="add-task-heading">Create New Task</h3>

        <label className="form-label">Task Title</label>
        <input
          className="form-input"
          type="text"
          placeholder="e.g. Design the login page"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />

        <label className="form-label">Priority</label>
        <select
          className="form-input"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <label className="form-label">Column</label>
        <select
          className="form-input"
          value={column}
          onChange={(e) => setColumn(e.target.value)}
        >
          <option value="todo">To Do</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <div className="modal-buttons">
          <button className="cancel-modal-btn" onClick={props.onClose}>Cancel</button>
          <button className="submit-modal-btn" onClick={handleSubmit}>Add Task</button>
        </div>
      </div>
    </div>
  )
}

export default AddTask