import { motion } from "framer-motion";

import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section
      id="contact"
      className="relative py-28 px-4 md:px-6 overflow-hidden"
    >

      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-orange-500/5" />

      {/* GLOW */}

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-orange-500/10 blur-[140px] rounded-full" />

      {/* CONTENT */}

      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        viewport={{
          once: true,
        }}
        className="relative z-10 max-w-5xl mx-auto glass rounded-[40px] border border-white/10 p-10 md:p-16 text-center"
      >

        {/* BADGE */}

        <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-3 rounded-full mb-8">

          <div className="w-3 h-3 rounded-full bg-orange-500" />

          <span className="text-sm text-gray-300">

            Premium Grooming Starts Here

          </span>

        </div>

        {/* HEADING */}

        <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-8">

          Elevate Your Style
          <span className="block gradient-text">

            With EliteCuts

          </span>

        </h2>

        {/* DESCRIPTION */}

        <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-3xl mx-auto mb-12">

          Discover premium grooming experiences tailored to your personality with expert barbers, luxury styling, and modern confidence-driven care.

        </p>

        {/* BUTTONS */}

        <div className="flex flex-col sm:flex-row gap-5 justify-center">

          {/* PRIMARY */}

          <Link
            to="/services"
            className="bg-orange-500 hover:bg-orange-600 transition px-8 py-4 rounded-2xl text-lg font-semibold"
          >

            Explore Services

          </Link>

          {/* SECONDARY */}

          <Link
            to="/signup"
            className="border border-white/10 hover:border-orange-500 hover:bg-white/5 transition px-8 py-4 rounded-2xl text-lg font-semibold"
          >

            Join EliteCuts

          </Link>

        </div>

        {/* CONTACT INFO */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-left">

          {/* PHONE */}

          <div className="glass rounded-3xl p-6">

            <p className="text-gray-400 text-sm mb-2">

              Phone

            </p>

            <h3 className="text-xl font-semibold">

              +91 98765 43210

            </h3>

          </div>

          {/* EMAIL */}

          <div className="glass rounded-3xl p-6">

            <p className="text-gray-400 text-sm mb-2">

              Email

            </p>

            <h3 className="text-xl font-semibold break-all">

              contact@elitecuts.com

            </h3>

          </div>

          {/* LOCATION */}

          <div className="glass rounded-3xl p-6">

            <p className="text-gray-400 text-sm mb-2">

              Location

            </p>

            <h3 className="text-xl font-semibold">

              Bangalore, India

            </h3>

          </div>

        </div>

      </motion.div>

    </section>
  );
};

export default CTASection;