import {
  useState,
  useMemo,
} from "react";

import SectionTitle from "../common/SectionTitle";

import ServiceCard from "./ServiceCard";

import { useServices } from "../../contexts/ServiceContext";

const ServicesGrid = () => {

  const {
    services,
    loading,
  } = useServices();

  const [activeCategory,
    setActiveCategory] =
    useState("All");

  // ONLY ACTIVE SERVICES

  const activeServices =
    services.filter(
      (service) =>
        service.isActive !== false,
    );

  // DYNAMIC CATEGORIES

  const categories =
    useMemo(() => {

      const uniqueCategories =
        [
          ...new Set(
            activeServices.map(
              (service) =>
                service.category,
            ),
          ),
        ];

      return [
        "All",
        ...uniqueCategories,
      ];

    }, [activeServices]);

  // FILTER SERVICES

  const filteredServices =
    activeCategory === "All"
      ? activeServices
      : activeServices.filter(
          (service) =>
            service.category ===
            activeCategory,
        );

  return (
    <section className="py-24 px-6">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <SectionTitle
          subtitle="Our Services"
          title="Professional Salon Services"
        />

        {/* FILTER BUTTONS */}

        <div className="flex flex-wrap justify-center gap-4 mb-14">

          {categories.map(
            (category) => (

              <button
                key={category}
                onClick={() =>
                  setActiveCategory(
                    category,
                  )
                }
                className={`px-6 py-3 rounded-full transition duration-300 ${
                  activeCategory === category
                    ? "bg-orange-500 text-white"
                    : "glass hover:bg-orange-500"
                }`}
              >

                {category}

              </button>
            ),
          )}

        </div>

        {/* LOADING */}

        {loading ? (

          <div className="text-center text-gray-400 py-16 text-lg">

            Loading services...

          </div>

        ) : filteredServices.length === 0 ? (

          <div className="glass rounded-3xl p-10 text-center text-gray-400">

            No active services available.

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {filteredServices.map(
              (service) => (

                <ServiceCard
                  key={
                    service.id
                  }
                  service={
                    service
                  }
                />
              ),
            )}

          </div>

        )}

      </div>

    </section>
  );
};

export default ServicesGrid;