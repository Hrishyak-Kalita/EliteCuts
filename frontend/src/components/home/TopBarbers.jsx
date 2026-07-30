import { motion } from "framer-motion";

import { useBarber } from "../../contexts/BarberContext";

const TopBarbers = () => {
  const {
    availableBarbers,
  } = useBarber();

  return (
    <section id="team" className="py-24 px-4 md:px-6">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="text-center mb-16">

          <h2 className="text-4xl md:text-6xl font-bold mb-5">

            Meet Our Experts

          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto text-lg">

            EliteCuts professionals delivering premium grooming experiences with expertise, creativity, and precision.

          </p>

        </div>

        {/* BARBERS */}

        {availableBarbers.length ===
        0 ? (

          <div className="glass rounded-3xl p-10 text-center text-gray-400">

            No barbers available currently.

          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

            {availableBarbers.map(
              (
                barber,
                index
              ) => (

                <motion.div
                  key={barber.id}
                  initial={{
                    opacity: 0,
                    y: 50,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.5,
                    delay:
                      index * 0.1,
                  }}
                  viewport={{
                    once: true,
                  }}
                  className="glass rounded-[32px] overflow-hidden border border-white/10 hover:border-orange-500 transition-all duration-300 group"
                >

                  {/* IMAGE */}

                  <div className="relative overflow-hidden">

                    <img
                      src={
                        barber.photoURL ||
                        `https://ui-avatars.com/api/?name=${
                          barber.name ||
                          "Barber"
                        }&background=f97316&color=fff`
                      }
                      alt={
                        barber.name
                      }
                      className="w-full h-[320px] object-cover group-hover:scale-105 transition duration-500"
                    />

                    {/* AVAILABILITY */}

                    <div className="absolute top-5 right-5">

                      <span className="bg-green-500 px-4 py-2 rounded-full text-xs">

                        Available

                      </span>

                    </div>

                  </div>

                  {/* CONTENT */}

                  <div className="p-7">

                    {/* TOP */}

                    <div className="mb-5">

                      <h3 className="text-3xl font-bold mb-2">

                        {barber.name}

                      </h3>

                      <p className="text-orange-400">

                        {barber.specialization ||
                          "Professional Barber"}

                      </p>

                    </div>

                    {/* STATS */}

                    <div className="flex items-center gap-3 flex-wrap mb-5">

                      <span className="bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-full text-sm">

                        ★ 4.8

                      </span>

                      <span className="bg-white/5 px-4 py-2 rounded-full text-sm text-gray-300">

                        {
                          barber.experience ||
                          "N/A"
                        }{" "}
                        Years Experience

                      </span>

                    </div>

                    {/* BIO */}

                    <p className="text-gray-400 leading-relaxed line-clamp-3">

                      {barber.bio ||
                        "EliteCuts professional barber specializing in premium grooming experiences and precision styling."}

                    </p>

                  </div>

                </motion.div>

              )
            )}

          </div>

        )}

      </div>

    </section>
  );
};

export default TopBarbers;