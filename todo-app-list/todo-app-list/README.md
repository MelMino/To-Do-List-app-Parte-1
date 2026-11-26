Yeny Miño
## Qué hice

Para no tener todo mezclado en un solo archivo, separé la app en componentes y sumé un contador de pendientes. Dejé `App.tsx` como el componente principal que también guarda las tareas en localStorage con `useEffect`, para que no se borren al recargar la página y tiene las funciones para agregar, tachar y borrar. Desde ahí le paso los datos y funciones por `props` a `TaskInput.tsx` (que tiene el input y el botón para sumar tareas) y a `TaskList.tsx` (que muestra la lista y permite eliminar).

El contador filtra las tareas sin hacer (`tasks.filter(t => !t.done).length`) y se actualiza solo cada vez que cambia la lista. Además, al hacer clic sobre una tarea se modifica su estado `done` y se le aplica la clase CSS que la tacha (`text-decoration: line-through`).

## Cómo correrlo

Abrí una terminal en la carpeta del proyecto, instalá las dependencias con `npm install` y levantá el servidor con `npm run dev`. Después entrá a `http://localhost:5173` desde tu navegador.