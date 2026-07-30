import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-white">
      <Navbar />

      <main
        className="
          flex-1
          pt-24
          overflow-x-hidden
        "
      >
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;