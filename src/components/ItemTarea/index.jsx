import CheckboxInput from "../CheckboxInput"
import Button from "../Button"
import { FaTrash } from 'react-icons/fa';
import './ItemTarea.scss'

const ItemTarea = ({ tarea, onEliminar, onCompletar }) => {
  return (
    <div className="item-tarea">
      <CheckboxInput marca={onCompletar} tarea={tarea} />
      <span className={`tarea-texto ${tarea.completada ? 'completada' : ''}`}>
        {tarea.texto}
      </span>
      <div className="acciones">
        <Button variant="icon" onClick={() => onEliminar(tarea.id)}>
          <FaTrash />
        </Button>
      </div>
    </div>
  )
}

export default ItemTarea;