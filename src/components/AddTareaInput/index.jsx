import TextInput from '../TextInput'
import Button from '../Button'
import { useState } from 'react'
import { FaPlus } from 'react-icons/fa';
import './AddTareaInput.scss'

const AddTareaInput = ({ onAgregar }) => {
    const [texto, setTexto] = useState('')

    const handleSubmit = () => {
        onAgregar(texto);
        setTexto('');
    }

    return (
        <div className="add-tarea-input-container">
            <div className="add-tarea-input">
                <TextInput
                    placeholder="Agregar nueva tarea"
                    value={texto}
                    onChange={(e) => { setTexto(e.target.value) }}
                />
                <Button
                    variant="icon"
                    onClick={handleSubmit}
                >
                    <FaPlus />
                </Button>
            </div>
        </div>
    )
}

export default AddTareaInput;