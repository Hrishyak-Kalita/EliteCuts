import { useParams } from "react-router-dom";

import MainLayout from "../../layouts/MainLayout";

import BookingForm from "../../components/booking/BookingForm";

import { useServices } from "../../contexts/ServiceContext";

const BookAppointment = () => {

  const { serviceId } =
    useParams();

  const {
    services,
    loading,
  } = useServices();

  // SAME WORKING FLOW AS SERVICES PAGE

  const selectedService =
    services.find(
      (service) =>
        service.id === serviceId,
    );

  // LOADING

  if (loading) {

    return (
      <MainLayout>

        <div className="min-h-screen flex items-center justify-center text-gray-400">

          Loading...

        </div>

      </MainLayout>
    );
  }

  // NOT FOUND

  if (!selectedService) {

    return (
      <MainLayout>

        <div className="min-h-screen flex items-center justify-center">

          <div className="glass rounded-3xl p-10 text-center">

            <h1 className="text-4xl font-bold mb-4">

              Service Not Found

            </h1>

          </div>

        </div>

      </MainLayout>
    );
  }

  return (
    <MainLayout>

      <div className="pt-32 px-6 pb-20">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10">

          {/* LEFT */}

          <div className="glass rounded-3xl overflow-hidden">

            <img
              src={selectedService.image}
              alt={selectedService.title}
              className="h-[400px] w-full object-cover"
            />

            <div className="p-8">

              <div className="flex justify-between items-center mb-4">

                <h1 className="text-4xl font-bold">

                  {selectedService.title}

                </h1>

                <span className="text-orange-400 text-2xl font-bold">

                  ${selectedService.price}

                </span>

              </div>

              <div className="flex gap-4 text-gray-400 mb-6">

                <span>

                  {selectedService.category}

                </span>

                <span>•</span>

                <span>

                  {selectedService.duration}

                </span>

              </div>

              <p className="text-gray-400 leading-relaxed">

                {selectedService.description}

              </p>

            </div>

          </div>

          {/* RIGHT */}

          <BookingForm
            selectedService={selectedService}
          />

        </div>

      </div>

    </MainLayout>
  );
};

export default BookAppointment;