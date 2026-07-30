import { useEffect, useState } from "react";

import Sidebar from "../components/dashboard/Sidebar";
import Navbar from "../components/common/Navbar";

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Prevent body scrolling when mobile sidebar is open
  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  const closeSidebar = () => setSidebarOpen(false);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">
      {/* FIXED NAVBAR */}

      <Navbar toggleSidebar={toggleSidebar} />

      {/* PAGE LAYOUT */}

      <div className="flex pt-24">
        {/* DESKTOP SIDEBAR */}

        <aside
          className="
            hidden
            lg:block
            fixed
            left-0
            top-24
            h-[calc(100vh-96px)]
            w-[280px]
            z-40
          "
        >
          <Sidebar />
        </aside>

        {/* MOBILE SIDEBAR */}

        {sidebarOpen && (
          <div
            className="
              fixed
              inset-0
              z-[999]
              bg-black/70
              backdrop-blur-sm
              lg:hidden
            "
            onClick={closeSidebar}
            aria-hidden="true"
          >
            <aside
              className="
                w-[280px]
                h-full
              "
              onClick={(e) => e.stopPropagation()}
            >
              <Sidebar closeSidebar={closeSidebar} />
            </aside>
          </div>
        )}

        {/* MAIN CONTENT */}

        <main
          id="main-content"
          className="
            flex-1
            lg:ml-[280px]
            px-4
            py-6
            md:px-8
            md:py-8
            overflow-x-hidden
          "
        >
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;