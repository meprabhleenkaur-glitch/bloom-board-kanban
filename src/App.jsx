import { useState, useEffect } from 'react'
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core'
import Sidebar from './components/Sidebar.jsx'
import Header from './components/Header.jsx'
import Column from './components/Column.jsx'
import AddTask from './components/AddTask.jsx'
import './App.css'

const columnList = [
  { id: 'todo', title: 'To Do' },
  { id: 'inprogress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
]

const startingTasks = [
  { id: 't1', title: 'Plan the weekly schedule', priority: 'Medium', column: 'todo' },
  { id: 't2', title: 'Read 10 pages of a book', priority: 'Low', column: 'todo' },
  { id: 't3', title: 'Finish React internship task', priority: 'High', column: 'inprogress' },
  { id: 't4', title: 'Water the plants', priority: 'Low', column: 'done' },
]

function App() {
  const [tasks, setTasks] = useState([])
  const [searchText, setSearchText] = useState('')
  const [showAddTask, setShowAddTask] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  )

  useEffect(() => {
    const saved = localStorage.getItem('bloomBoardTasks')
    if (saved) {
      setTasks(JSON.parse(saved))
    } else {
      setTasks(startingTasks)
    }
  }, [])

  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem('bloomBoardTasks', JSON.stringify(tasks))
    }
  }, [tasks])

  function handleAddTask(newTaskData) {
    const newTask = {
      id: 't' + Date.now(),
      title: newTaskData.title,
      priority: newTaskData.priority,
      column: newTaskData.column,
    }
    setTasks([...tasks, newTask])
    setShowAddTask(false)
  }

  function handleDeleteTask(taskId) {
    setTasks(tasks.filter((task) => task.id !== taskId))
  }

  function handleEditTask(taskId, newTitle) {
    setTasks(tasks.map((task) => task.id === taskId ? { ...task, title: newTitle } : task))
  }

  function handlePriorityChange(taskId, newPriority) {
    setTasks(tasks.map((task) => task.id === taskId ? { ...task, priority: newPriority } : task))
  }

  function handleMoveTask(taskId, direction) {
    const task = tasks.find((t) => t.id === taskId)
    const currentIndex = columnList.findIndex((c) => c.id === task.column)
    let newIndex = direction === 'left' ? currentIndex - 1 : currentIndex + 1
    if (newIndex < 0 || newIndex >= columnList.length) return

    const newColumnId = columnList[newIndex].id
    setTasks(tasks.map((t) => t.id === taskId ? { ...t, column: newColumnId } : t))
  }

  function handleDragEnd(event) {
    const active = event.active
    const over = event.over
    if (!over) return

    const activeTask = tasks.find((t) => t.id === active.id)
    if (!activeTask) return

    let targetColumn = over.id
    const overTask = tasks.find((t) => t.id === over.id)
    if (overTask) targetColumn = overTask.column

    const isRealColumn = columnList.some((c) => c.id === targetColumn)
    if (!isRealColumn) return

    setTasks(tasks.map((t) => t.id === activeTask.id ? { ...t, column: targetColumn } : t))
  }

  function getTasksForColumn(columnId) {
    return tasks.filter((task) => {
      const isInColumn = task.column === columnId
      const matchesSearch = task.title.toLowerCase().includes(searchText.toLowerCase())
      return isInColumn && matchesSearch
    })
  }

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-area">
        <Header searchText={searchText} onSearchChange={setSearchText} onAddClick={() => setShowAddTask(true)} />
        <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
          <div className="board">
            {columnList.map((col, index) => (
              <Column
                key={col.id}
                columnId={col.id}
                title={col.title}
                tasks={getTasksForColumn(col.id)}
                onDelete={handleDeleteTask}
                onEdit={handleEditTask}
                onPriorityChange={handlePriorityChange}
                onMove={handleMoveTask}
                canMoveLeft={index > 0}
                canMoveRight={index < columnList.length - 1}
              />
            ))}
          </div>
        </DndContext>
      </div>
      {showAddTask && <AddTask onAdd={handleAddTask} onClose={() => setShowAddTask(false)} />}
    </div>
  )
}

export default App