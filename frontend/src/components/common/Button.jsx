const Button = ({
  text,
  children,
  className = "",
  onClick,
  type = "button",
  disabled = false,
  loading = false,
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-busy={loading}
      className={`
        inline-flex
        items-center
        justify-center
        gap-2
        px-6
        py-3
        rounded-full
        font-semibold
        transition-all
        duration-200
        bg-orange-500
        hover:bg-orange-600
        active:scale-[0.98]
        focus:outline-none
        focus:ring-2
        focus:ring-orange-400
        focus:ring-offset-2
        focus:ring-offset-[#0b0b0b]
        disabled:opacity-60
        disabled:cursor-not-allowed
        disabled:hover:bg-orange-500
        ${className}
      `}
    >
      {loading && (
        <span
          className="
            w-4
            h-4
            border-2
            border-white
            border-t-transparent
            rounded-full
            animate-spin
          "
        />
      )}

      {children || text}
    </button>
  );
};

export default Button;