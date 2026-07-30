const Loader = ({
  size = "md",
  className = "",
}) => {
  const sizes = {
    sm: "w-6 h-6 border-2",
    md: "w-12 h-12 border-4",
    lg: "w-16 h-16 border-[5px]",
  };

  return (
    <div
      className={`flex items-center justify-center py-20 ${className}`}
      role="status"
      aria-live="polite"
    >
      <div
        className={`
          rounded-full
          animate-spin
          border-orange-500
          border-t-transparent
          ${sizes[size]}
        `}
      />

      <span className="sr-only">
        Loading...
      </span>
    </div>
  );
};

export default Loader;