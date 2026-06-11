const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white grid lg:grid-cols-2">

      {/* LEFT SIDE */}

      <div className="hidden lg:flex items-center justify-center p-10">

        <div className="max-w-xl">

          <p className="uppercase tracking-[5px] text-orange-400 mb-4">
            EliteCuts
          </p>

          <h1 className="text-6xl font-bold leading-tight">
            Premium Grooming
            <span className="gradient-text">
              {" "}Experience
            </span>
          </h1>

          <p className="text-gray-400 mt-6 text-lg leading-relaxed">
            Book appointments, manage grooming sessions,
            and experience luxury salon services with
            modern technology.
          </p>

        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="flex items-center justify-center p-6">
        {children}
      </div>

    </div>
  );
};

export default AuthLayout;