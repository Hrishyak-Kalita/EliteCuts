
import Navbar from "../../components/common/Navbar";

import HeroSection from "../../components/home/HeroSection";

import FeaturedServices from "../../components/home/FeaturedServices";

import TopBarbers from "../../components/home/TopBarbers";

import GallerySection from "../../components/home/GallerySection";

import Testimonials from "../../components/home/Testimonials";

import WhyChooseUs from "../../components/home/WhyChooseUs";

import CTASection from "../../components/home/CTASection";

import Contact from "./Contact";

import Footer from "../../components/common/Footer";

const Home = () => {
  return (
    <div className="bg-[#0b0b0b] text-white overflow-x-hidden">

      {/* NAVBAR */}

      <Navbar />

      {/* HERO */}

      <section id="hero">

        <HeroSection />

      </section>

      {/* SERVICES */}

      <section id="services">

        <FeaturedServices />

      </section>

      {/* BARBERS */}

      <section id="barbers">

        <TopBarbers />

      </section>

      {/* GALLERY */}

      <section id="gallery">

        <GallerySection />

      </section>

      {/* TESTIMONIALS */}

      <section id="testimonials">

        <Testimonials />

      </section>

      {/* WHY US */}

      <section id="why-choose-us">

        <WhyChooseUs />

      </section>

      {/* CTA */}

      <section id="cta">

        <CTASection />

      </section>

      {/* CONTACT */}

      <section id="contact">

        <Contact />

      </section>

      {/* FOOTER */}

      <Footer />

    </div>
  );
};

export default Home;

