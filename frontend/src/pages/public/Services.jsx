import MainLayout from "../../layouts/MainLayout";

import ServicesGrid from "../../components/services/ServicesGrid";

const Services = () => {
  return (
    <MainLayout>

      <div className="pt-32 px-6 text-center">

        <h1 className="text-5xl md:text-6xl font-bold">
          Our Services
        </h1>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
          Explore premium salon and grooming services
          designed for modern styling and luxury care.
        </p>

      </div>

      <ServicesGrid />

    </MainLayout>
  );
};

export default Services;