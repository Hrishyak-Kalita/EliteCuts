import { motion } from "framer-motion";
import SectionTitle from "../common/SectionTitle";

const images = [
  "https://images.unsplash.com/photo-1517832606299-7ae9b720a186",
  "https://images.unsplash.com/photo-1621605815971-fbc98d665033",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f",
  "https://images.unsplash.com/photo-1503951914875-452162b0f3f1",
];

const GallerySection = () => {
  return (
    <section  id="gallery" className="py-24 px-6">

      <div className="max-w-7xl mx-auto">

        <SectionTitle
          subtitle="Our Gallery"
          title="Premium Grooming Looks"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-3xl group"
            >

              <img
                src={image}
                alt="Gallery"
                className="h-[400px] w-full object-cover group-hover:scale-110 transition duration-500"
              />

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default GallerySection;