import ItemTarea from "../ItemTarea"
import './TablaTareas.scss'

const TablaTareas = ({tareas, onEliminar, onCompletar}) => {
    return (
        <div className="tabla-tareas">
          {tareas.length === 0 ? (
            <div className="empty-state">
              No hay tareas pendientes
            </div>
          ) : (
            tareas.map((tarea) => (
              <ItemTarea key={tarea.id} tarea={tarea} onEliminar={onEliminar} onCompletar={onCompletar} />
            ))
          )}
        </div>
    )
}

export default TablaTareas