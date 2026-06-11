const ProfileCompletionCard = ({
  profileData,
}) => {
  const fields = [
    profileData.name,
    profileData.email,
    profileData.phone,
    profileData.gender,
    profileData.location,
  ];

  const completed =
    fields.filter(Boolean).length;

  const percentage = Math.round(
    (completed / fields.length) * 100
  );

  return (
    <div className="glass rounded-3xl p-6">

      <h2 className="text-2xl font-bold mb-6">

        Profile Completion

      </h2>

      {/* BAR */}

      <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden mb-4">

        <div
          className="h-full bg-orange-500"
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

      <p className="text-gray-400">

        {percentage}% completed

      </p>

    </div>
  );
};

export default ProfileCompletionCard;