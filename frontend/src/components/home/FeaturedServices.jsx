import {
  motion,
} from "framer-motion";

import {
  useNavigate,
} from "react-router-dom";

import {
  Star,
} from "lucide-react";

import SectionTitle from "../common/SectionTitle";

import Button from "../common/Button";

import { useServices } from "../../contexts/ServiceContext";

import { formatCurrency } from "../../utils/formatCurrency";

const FeaturedServices =
  () => {

    const navigate =
      useNavigate();

    const {
      services,
      loading,
    } = useServices();

    const activeServices =
      services.filter(
        (service) =>
          service.isActive !== false,
      );

    const featuredOnly =
      activeServices.filter(
        (service) =>
          service.featured === true,
      );

    const featuredServices =
      featuredOnly.length > 0
        ? featuredOnly.slice(
            0,
            3,
          )
        : activeServices.slice(
            0,
            3,
          );

    return (
      <section className="py-24 px-6">

        <div className="max-w-7xl mx-auto">

          <SectionTitle
            subtitle="Premium Grooming"
            title="Featured Services"
          />

          {loading ? (

            <div className="text-center text-gray-400 py-12">

              Loading services...

            </div>

          ) : featuredServices.length === 0 ? (

            <div className="glass rounded-3xl p-10 text-center text-gray-400">

              No services available.

            </div>

          ) : (

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

              {featuredServices.map(
                (
                  service,
                  index,
                ) => (

                  <motion.div
                    key={
                      service.id
                    }
                    initial={{
                      opacity: 0,
                      y: 80,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: 0.5,
                      delay:
                        index *
                        0.2,
                    }}
                    viewport={{
                      once: true,
                    }}
                    className="glass rounded-3xl overflow-hidden group hover:-translate-y-2 transition duration-300 border border-yellow-500/10"
                  >

                    <div className="relative overflow-hidden">

                      <img
                        src={
                          service.image
                        }
                        alt={
                          service.title
                        }
                        className="h-72 w-full object-cover group-hover:scale-110 transition duration-500"
                      />

                      {service.featured && (

                        <div className="absolute top-4 left-4 bg-yellow-500 text-black px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2">

                          <Star size={14} />

                          Featured

                        </div>

                      )}

                    </div>

                    <div className="p-6">

                      <div className="flex justify-between items-center gap-4 mb-4">

                        <h3 className="text-2xl font-semibold">

                          {
                            service.title
                          }

                        </h3>

                        <span className="text-orange-400 font-bold text-lg whitespace-nowrap">

                          {
                            formatCurrency(
                              service.price,
                            )
                          }

                        </span>

                      </div>

                      <p className="text-gray-400 mb-6 leading-relaxed min-h-[72px]">

                        {
                          service.description
                        }

                      </p>

                      <Button
                        text="Book Appointment"
                        className="w-full"
                        onClick={() =>
                          navigate(
                            `/book-appointment/${service.id}`,
                          )
                        }
                      />

                    </div>

                  </motion.div>
                ),
              )}

            </div>

          )}

        </div>

      </section>
    );
  };

export default FeaturedServices;