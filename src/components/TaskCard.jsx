import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

function TaskCard(props) {
  const task = props.task
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(task.title)

  const sortable = useSortable({ id: task.id })
  const setNodeRef = sortable.setNodeRef
  const attributes = sortable.attributes
  const listeners = sortable.listeners
  const transform = sortable.transform
  const transition = sortable.transition
  const isDragging = sortable.isDragging

  const cardStyle = {
    transform: CSS.Transform.toString(transform),
    transition: transition,
    opacity: isDragging ? 0.5 : 1,
  }

  function handleSaveEdit() {
    if (editedTitle.trim() === '') {
      return
    }
    props.onEdit(task.id, editedTitle)
    setIsEditing(false)
  }

  function getPriorityClass() {
    if (task.priority === 'High') {
      return 'priority-badge priority-high'
    } else if (task.priority === 'Medium') {
      return 'priority-badge priority-medium'
    } else {
      return 'priority-badge priority-low'
    }
  }

  return (
    <div className="task-card" ref={setNodeRef} style={cardStyle}>
      <div className="drag-handle" {...attributes} {...listeners}>
        ⠿
      </div>

      {isEditing ? (
        <div className="edit-box">
          <input
            className="edit-input"
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            autoFocus
          />
          <div className="edit-buttons">
            <button className="save-btn" onClick={handleSaveEdit}>Save</button>
            <button className="cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
          </div>
        </div>
      ) : (
        <>
          <p className="task-title">{task.title}</p>

          <div className="task-footer">
            <select
              className={getPriorityClass()}
              value={task.priority}
              onChange={(e) => props.onPriorityChange(task.id, e.target.value)}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <div className="task-icons">
              <button className="icon-btn" title="Edit" onClick={() => setIsEditing(true)}>✏️</button>
              <button className="icon-btn" title="Delete" onClick={() => props.onDelete(task.id)}>🗑️</button>
            </div>
          </div>

          <div className="move-buttons">
            {props.canMoveLeft && (
              <button className="move-btn" onClick={() => props.onMove(task.id, 'left')}>← Move</button>
            )}
            {props.canMoveRight && (
              <button className="move-btn" onClick={() => props.onMove(task.id, 'right')}>Move →</button>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default TaskCard