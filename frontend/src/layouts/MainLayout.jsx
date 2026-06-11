import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const MainLayout = ({ children }) => {
  return (
    <>
      <Navbar />

      <main className="pt-24">
        {children}
      </main>

      <Footer />
    </>
  );
};

export default MainLayout;