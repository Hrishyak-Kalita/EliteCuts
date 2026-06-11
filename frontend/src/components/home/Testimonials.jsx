import { motion } from "framer-motion";
import SectionTitle from "../common/SectionTitle";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Regular Customer",
    review:
      "Best salon experience I’ve had. Premium ambience and excellent stylists.",
  },
  {
    id: 2,
    name: "Aman Verma",
    role: "Customer",
    review:
      "Easy online booking and top-quality grooming services. Highly recommended.",
  },
  {
    id: 3,
    name: "Rohit Das",
    role: "Customer",
    review:
      "Professional staff and modern salon experience with excellent service quality.",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Testimonials" title="What Our Clients Say" />

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-8"
            >
              <div className="flex items-center gap-1 text-orange-400 mb-5">
                ★★★★★
              </div>

              <p className="text-gray-300 leading-relaxed mb-6">
                "{item.review}"
              </p>

              <div>
                <h4 className="font-semibold text-lg">{item.name}</h4>

                <p className="text-gray-500 text-sm">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
