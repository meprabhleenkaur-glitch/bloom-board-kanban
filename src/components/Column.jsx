import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import TaskCard from './TaskCard.jsx'

function Column(props) {
  const droppable = useDroppable({ id: props.columnId })
  const setNodeRef = droppable.setNodeRef

  const taskIds = props.tasks.map((task) => task.id)

  return (
    <div className={'column column-' + props.columnId}>
      <div className="column-header">
        <h3 className="column-title">{props.title}</h3>
        <span className="column-count">{props.tasks.length}</span>
      </div>

      <div className="column-body" ref={setNodeRef}>
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {props.tasks.length === 0 && (
            <p className="empty-text">No tasks yet</p>
          )}

          {props.tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={props.onDelete}
              onEdit={props.onEdit}
              onPriorityChange={props.onPriorityChange}
              onMove={props.onMove}
              canMoveLeft={props.canMoveLeft}
              canMoveRight={props.canMoveRight}
            />
          ))}
        </SortableContext>
      </div>
    </div>
  )
}

export default Column