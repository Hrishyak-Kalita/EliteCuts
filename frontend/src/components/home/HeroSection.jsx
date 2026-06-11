import { motion } from "framer-motion";

import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20 px-4 md:px-6">

      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-gradient-to-br from-[#0b0b0b] via-[#111111] to-[#1a1a1a]" />

      {/* GLOW */}

      <div className="absolute top-[-120px] right-[-120px] w-[350px] h-[350px] bg-orange-500/20 blur-[120px] rounded-full" />

      <div className="absolute bottom-[-120px] left-[-120px] w-[350px] h-[350px] bg-orange-500/10 blur-[120px] rounded-full" />

      {/* CONTENT */}

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 xl:grid-cols-2 gap-16 items-center">

        {/* LEFT */}

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
        >

          {/* BADGE */}

          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-3 rounded-full mb-8">

            <div className="w-3 h-3 rounded-full bg-orange-500" />

            <span className="text-sm text-gray-300">

              Premium Grooming Experience

            </span>

          </div>

          {/* HEADING */}

          <h1 className="text-5xl sm:text-6xl xl:text-7xl font-bold leading-tight mb-8">

            Crafting
            <span className="block gradient-text">

              Confidence

            </span>

            Through Premium Grooming

          </h1>

          {/* DESCRIPTION */}

          <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl mb-10">

            EliteCuts combines expert barbers, luxury styling, and personalized grooming experiences designed to elevate confidence and individuality.

          </p>

          {/* BUTTONS */}

          <div className="flex flex-col sm:flex-row gap-5 mb-12">

            {/* PRIMARY */}

            <Link
              to="/services"
              className="bg-orange-500 hover:bg-orange-600 transition px-8 py-4 rounded-2xl text-lg font-semibold text-center"
            >

              Explore Services

            </Link>

            {/* SECONDARY */}

            <Link
              to="/team"
              className="border border-white/10 hover:border-orange-500 hover:bg-white/5 transition px-8 py-4 rounded-2xl text-lg font-semibold text-center"
            >

              Meet Our Experts

            </Link>

          </div>

          {/* STATS */}

          <div className="grid grid-cols-3 gap-6 max-w-2xl">

            <div>

              <h3 className="text-3xl md:text-4xl font-bold mb-2">

                5K+

              </h3>

              <p className="text-gray-400 text-sm">

                Happy Clients

              </p>

            </div>

            <div>

              <h3 className="text-3xl md:text-4xl font-bold mb-2">

                4.9★

              </h3>

              <p className="text-gray-400 text-sm">

                Average Rating

              </p>

            </div>

            <div>

              <h3 className="text-3xl md:text-4xl font-bold mb-2">

                10+

              </h3>

              <p className="text-gray-400 text-sm">

                Expert Barbers

              </p>

            </div>

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.7,
            delay: 0.2,
          }}
          className="relative"
        >

          {/* MAIN IMAGE */}

          <div className="relative overflow-hidden rounded-[40px] border border-white/10">

            <img
              src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=1600&auto=format&fit=crop"
              alt="EliteCuts Barber"
              className="w-full h-[650px] object-cover"
            />

            {/* OVERLAY */}

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          </div>

          {/* FLOATING CARD 1 */}

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.8,
            }}
            className="absolute bottom-6 left-6 glass rounded-3xl p-5 backdrop-blur-xl border border-white/10"
          >

            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center text-2xl font-bold">

                ★

              </div>

              <div>

                <h3 className="text-xl font-semibold">

                  Premium Experience

                </h3>

                <p className="text-gray-400 text-sm">

                  Trusted by thousands

                </p>

              </div>

            </div>

          </motion.div>

          {/* FLOATING CARD 2 */}

          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              delay: 1,
            }}
            className="absolute top-6 right-6 glass rounded-3xl px-6 py-5 backdrop-blur-xl border border-white/10"
          >

            <p className="text-gray-400 text-sm mb-2">

              Professional Stylists

            </p>

            <h3 className="text-3xl font-bold">

              Elite Team

            </h3>

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
};

export default HeroSection;