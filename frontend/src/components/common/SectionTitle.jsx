const SectionTitle = ({
  title,
  subtitle,
  align = "center",
}) => {
  return (
    <div
      className={`
        mb-14
        ${align === "center" ? "text-center" : "text-left"}
      `}
    >
      {subtitle && (
        <p className="text-orange-400 uppercase tracking-[4px] mb-3">
          {subtitle}
        </p>
      )}

      <h2 className="text-4xl md:text-5xl font-bold leading-tight">
        {title}
      </h2>
    </div>
  );
};

export default SectionTitle;