const AuthLayout = ({ children }) => {
  return (
    <div
      className="
        min-h-screen
        bg-[#0b0b0b]
        text-white
        grid
        lg:grid-cols-2
      "
    >
      {/* LEFT SIDE */}

      <section
        className="
          hidden
          lg:flex
          items-center
          justify-center
          px-12
          xl:px-20
        "
      >
        <div className="max-w-xl">
          <p className="uppercase tracking-[5px] text-orange-400 mb-4">
            EliteCuts
          </p>

          <h1 className="text-5xl xl:text-6xl font-bold leading-tight">
            Premium Grooming
            <span className="gradient-text">
              {" "}Experience
            </span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-gray-400">
            Book appointments, manage grooming sessions,
            and experience luxury salon services through
            a modern, reliable and seamless booking platform.
          </p>
        </div>
      </section>

      {/* RIGHT SIDE */}

      <main
        className="
          flex
          items-center
          justify-center
          px-6
          py-10
          md:px-10
        "
      >
        <div className="w-full max-w-md">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AuthLayout;