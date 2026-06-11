import { useState } from "react";

import Sidebar from "../components/dashboard/Sidebar";

import Navbar from "../components/common/Navbar";

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">
      {/* FIXED NAVBAR */}

      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      {/* LAYOUT */}

      <div className="flex pt-24">
        {/* DESKTOP SIDEBAR */}
        <div
          className="
            hidden
            lg:block
            fixed
            left-0
            top-24
            h-[calc(100vh-96px)]
            z-40
          "
        >
          <Sidebar />
        </div>

        {/* MOBILE SIDEBAR */}

        {sidebarOpen && (
          <div
            className="
      fixed
      inset-0
      z-[9997]
      bg-black/70
      backdrop-blur-sm
      lg:hidden
    "
            onClick={() => setSidebarOpen(false)}
          >
            <div
              className="
        w-[280px]
        h-full
      "
              onClick={(e) => e.stopPropagation()}
            >
              <Sidebar closeSidebar={() => setSidebarOpen(false)} />
            </div>
          </div>
        )}

        {/* MAIN CONTENT */}
        <main
          className="
            flex-1
            lg:ml-[280px]
            p-4
            md:p-8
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
