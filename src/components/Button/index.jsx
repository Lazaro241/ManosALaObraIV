import './Button.scss'

const Button = ({ variant = 'text', onClick, children }) => {
  const className = `btn btn--${variant}`;

  return (
    <button
      className={className}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
