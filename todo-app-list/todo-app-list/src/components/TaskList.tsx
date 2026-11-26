import type { Task } from '../types'

// Recibe la lista para dibujar y dos funciones para avisar qué pasó
type TaskListProps = {
	tasks: Task[]
	onToggle: (id: number) => void
	onRemove: (id: number) => void
}

function TaskList({ tasks, onToggle, onRemove }: TaskListProps) {
	return (
		<div>
			<ul className="lista-tareas">
				{tasks.length === 0 && (
					<li> No hay Tareas aún. </li>
				)}
				{tasks.map(task => (
					<li key={task.id} className="linea-tarea">
						<span
							className={task.done ? 'done' : ''}
							onClick={() => onToggle(task.id)}
							title="Marcar como completada">
							{task.text}
						</span>
						<button
							onClick={() => onRemove(task.id)}
							title="Eliminar Tarea"
						>
							x
						</button>
					</li>
				))}
			</ul>
		</div>
	)
}

export default TaskList