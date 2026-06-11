import { useNavigate } from "react-router-dom";

const ServiceCard = ({
  service,
}) => {

  const navigate =
    useNavigate();

  const handleBooking =
    () => {

      console.log(
        "SERVICE ID:",
        service.id,
      );

      navigate(
        `/book-appointment/${service.id}`,
      );
    };

  return (
    <div className="glass rounded-3xl overflow-hidden hover:scale-[1.02] transition duration-300">

      {/* IMAGE */}

      <img
        src={service.image}
        alt={service.title}
        className="h-64 w-full object-cover"
      />

      {/* CONTENT */}

      <div className="p-6">

        <div className="flex justify-between items-center mb-4">

          <h2 className="text-2xl font-bold">

            {service.title}

          </h2>

          <span className="text-orange-400 font-bold text-xl">

            ${service.price}

          </span>

        </div>

        <p className="text-gray-400 mb-6 leading-relaxed">

          {service.description}

        </p>

        <div className="flex justify-between items-center mb-6 text-sm text-gray-400">

          <span>

            {service.category}

          </span>

          <span>

            {service.duration}

          </span>

        </div>

        {/* BUTTON */}

        <button
          onClick={
            handleBooking
          }
          className="w-full bg-orange-500 hover:bg-orange-600 py-4 rounded-xl font-semibold transition"
        >

          Book Appointment

        </button>

      </div>

    </div>
  );
};

export default ServiceCard;