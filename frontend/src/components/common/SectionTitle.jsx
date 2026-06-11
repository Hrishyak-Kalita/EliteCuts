const SectionTitle = ({
  title,
  subtitle,
}) => {
  return (
    <div className="text-center mb-14">
      <p className="text-orange-400 uppercase tracking-[4px] mb-3">
        {subtitle}
      </p>

      <h2 className="text-4xl md:text-5xl font-bold">
        {title}
      </h2>
    </div>
  );
};

export default SectionTitle;