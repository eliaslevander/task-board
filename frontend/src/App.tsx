import './App.css'
import { useState, useEffect, useMemo } from 'react'
import useFetch from './hooks/useFetch'
import type { Task } from './types/Task'
import debounce from './utils/debounce'

function App() {
  const initialData = useFetch<Task[]>("/api/tasks")
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    const setInitalData = async () => {
      setTasks(initialData.data)
    }
    setInitalData();
  }, [initialData])

  const handleDeleteTask = async (id: number) => {
    try {
      const response = await fetch("/api/tasks", {
        method: "DELETE",
        headers: {
          "Content-type": "application/json"
        },
        body: JSON.stringify({ id: id })
      })
      console.log(response)
      if (response.status === 200) {
        const filteredTasks = tasks.filter((t) => t.id !== id)
        console.log(filteredTasks)
        setTasks(filteredTasks)
      }
    } catch (error) {
      console.error(error)
    }
  }


  const debouncedPatch = useMemo(
    () => debounce(async (id: number, field: string, newValue: string | boolean) => {
      try {
        const response = await fetch(`/api/tasks/${id}`, {
          method: "PATCH",
          headers: {
            "Content-type": "application/json"
          },
          body: JSON.stringify({ [field]: newValue })
        })
        console.log(response)
      } catch (error) {
        console.error(error)
      }
    }, 500), []
  )

  const handleUpdateTask = (id: number, field: string, newValue: string | boolean) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ?
          { ...task, [field]: newValue } : task
      ))
    console.log(tasks)
    debouncedPatch(id, field, newValue)
  }



  const handleCreateTask = async () => {
    try {

      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: {
          "Content-type": "application/json"
        }
      })

      const result = await response.json()

      const { title, content, id } = result
      // Uppdatera state optimistic
      setTasks([...tasks, {
        title: title,
        content: content,
        id: id
      }])
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <main>
      <ul className="task-card-container">
        {initialData.loading && <p>Loading...</p>}
        {initialData.error && <p>ERROR: Could not fetch tasks</p>}
        {tasks && tasks?.map((task, index) =>
          <li className={`task-card ${task.taskCompleted === true ? "completed" : ""}`} key={index}>
            <input onChange={(e) => handleUpdateTask(task.id, "title", e.target.value)} value={task.title} className="task-title" />
            <textarea onChange={(e) => handleUpdateTask(task.id, "content", e.target.value)} value={task.content} className="task-content" />
            <button onClick={() => handleDeleteTask(task.id)}>Delete</button>
            <button onClick={() => handleUpdateTask(task.id, "taskCompleted", !task.taskCompleted)}>{`Mark as ${task.taskCompleted ? "not completed" : "completed"}`}</button>
          </li>)}
        <li>
          <button onClick={handleCreateTask}>Create new task</button>
        </li>
      </ul>
    </main>
  )
}

export default App
