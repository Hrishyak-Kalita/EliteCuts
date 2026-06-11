const Button = ({
  text,
  className = "",
  onClick,
  type = "button",
  disabled = false,
}) => {

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`bg-orange-500 hover:bg-orange-600 transition duration-300 px-6 py-3 rounded-full font-semibold disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
    >

      {text}

    </button>
  );
};

export default Button;