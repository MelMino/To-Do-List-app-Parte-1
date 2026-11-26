import { useState } from 'react'

// Las props que recibe: una función que avisa "se agregó este texto"
type TaskInputProps = {
	onAdd: (text: string) => void
}

function TaskInput({ onAdd }: TaskInputProps) {
	// El texto que se está escribiendo vive acá, porque solo le importa a este componente
	const [input, setInput] = useState('')

	function handleAdd() {
		const inputFree = input.trim()
		if (inputFree === '') return
		onAdd(inputFree) // le avisa al padre (App) del texto nuevo
		setInput('')     // limpia el input
	}

	return (
		<div className="entrada">
			<input
				type="text"
				placeholder="Nueva tarea..."
				value={input}
				onChange={e => setInput(e.target.value)}
			/>
			<button onClick={handleAdd}> Agregar Tareita </button>
		</div>
	)
}

export default TaskInput