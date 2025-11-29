import './TextInput.scss'

const TextInput = ({ value, placeholder, onChange }) => {
    return (
        <input
            type="text"
            className="text-input"
            placeholder={placeholder}
            onChange={onChange}
            value={value}
        />
    );
}

export default TextInput;
