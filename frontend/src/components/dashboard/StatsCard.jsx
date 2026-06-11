const StatsCard = ({
  title,
  value,
  icon,
}) => {
  return (
    <div className="glass rounded-3xl p-6">

      <div className="flex items-center justify-between mb-6">

        <h3 className="text-gray-400">
          {title}
        </h3>

        <div className="text-orange-400">
          {icon}
        </div>

      </div>

      <h2 className="text-4xl font-bold">
        {value}
      </h2>

    </div>
  );
};

export default StatsCard;