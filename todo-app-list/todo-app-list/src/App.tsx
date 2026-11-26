import { useState } from 'react'
import type { Task } from './types'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import './App.css'

function App() {
	// El estado de las tareas vive SOLO acá
	const [tasks, setTasks] = useState<Task[]>([])

	function addTask(text: string) {
		const newTask: Task = { id: Date.now(), text: text, done: false }
		setTasks([newTask, ...tasks])
	}

	const toggleTask = (id: number) => {
		setTasks(tasks.map(t =>
			t.id === id ? { ...t, done: !t.done } : t
		))
	}

	const removeTask = (id: number) => {
		setTasks(tasks.filter(task => task.id !== id))
	}

	// Contador de pendientes: las tareas que NO están hechas
	const pendientes = tasks.filter(t => !t.done).length

	return (
		<div className="app">
			<h1> Todo List </h1>
			<br />
			<TaskInput onAdd={addTask} />
			<TaskList tasks={tasks} onToggle={toggleTask} onRemove={removeTask} />
			<p className="contador">
				Tareas pendientes: <strong>{pendientes}</strong> de {tasks.length}
			</p>
		</div>
	)
}

export default App