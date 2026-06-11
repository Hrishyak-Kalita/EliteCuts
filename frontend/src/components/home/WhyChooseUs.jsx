import { motion } from "framer-motion";
import { Scissors, Sparkles, Clock3, BadgeCheck } from "lucide-react";

import SectionTitle from "../common/SectionTitle";

const features = [
  {
    id: 1,
    icon: <Scissors size={40} />,
    title: "Expert Stylists",
    description:
      "Professional barbers and grooming experts with years of experience.",
  },
  {
    id: 2,
    icon: <Sparkles size={40} />,
    title: "Premium Products",
    description: "We use only premium quality salon and grooming products.",
  },
  {
    id: 3,
    icon: <Clock3 size={40} />,
    title: "Easy Booking",
    description: "Book appointments instantly with seamless slot management.",
  },
  {
    id: 4,
    icon: <BadgeCheck size={40} />,
    title: "Trusted Service",
    description: "Thousands of satisfied customers trust our salon experience.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          subtitle="Why Choose Us"
          title="Luxury Grooming Experience"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-8 hover:-translate-y-2 transition duration-300"
            >
              <div className="text-orange-400 mb-6">{feature.icon}</div>

              <h3 className="text-2xl font-semibold mb-4">{feature.title}</h3>

              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
