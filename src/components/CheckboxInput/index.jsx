import './CheckboxInput.scss'

const CheckboxInput = ({ marca, tarea }) => {
    return (
        <input
            className="checkbox-input"
            type="checkbox"
            checked={tarea.completada}
            onChange={() => marca(tarea.id)}
        />
    );
}

export default CheckboxInput;