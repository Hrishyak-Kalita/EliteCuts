import { CalendarCheck, Clock3, CheckCircle, DollarSign } from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";

import StatsCard from "../../components/dashboard/StatsCard";

import BookingTable from "../../components/dashboard/BookingTable";

import UpcomingBookingCard from "../../components/dashboard/UpcomingBookingCard";

import ProfileCompletionCard from "../../components/dashboard/ProfileCompletionCard";

import { useAuth } from "../../contexts/AuthContext";

import { useBookings } from "../../contexts/BookingContext";

import { useProfile } from "../../contexts/ProfileContext";

import { formatCurrency } from "../../utils/formatCurrency";

const UserDashboard = () => {
  const { user } = useAuth();

  const { profileData } = useProfile();

  const {
    bookings,

    totalBookings,

    upcomingBookings,

    completedBookings,

    totalSpent,
  } = useBookings();

  // NEXT BOOKING

  const nextBooking = bookings
    .filter((booking) => booking.status === "Confirmed")
    .sort((a, b) => {
      const dateA = new Date(`${a.date} ${a.slot}`);

      const dateB = new Date(`${b.date} ${b.slot}`);

      return dateA - dateB;
    })[0];

  return (
    <DashboardLayout>
      {/* HEADER */}

      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-bold">Dashboard</h1>

        <p className="text-gray-400 mt-3 text-sm md:text-base">
          Welcome back, {user?.displayName || "User"}
        </p>
      </div>

      {/* STATS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
        <StatsCard
          title="Total Bookings"
          value={totalBookings}
          icon={<CalendarCheck />}
        />

        <StatsCard
          title="Upcoming"
          value={upcomingBookings}
          icon={<Clock3 />}
        />

        <StatsCard
          title="Completed"
          value={completedBookings}
          icon={<CheckCircle />}
        />

        <StatsCard
          title="Total Spent"
          value={formatCurrency(totalSpent)}
          icon={<DollarSign />}
        />
      </div>

      {/* TOP GRID */}

      <div className="grid lg:grid-cols-3 gap-6 mb-10">
        {/* NEXT BOOKING */}

        <div className="lg:col-span-2">
          <UpcomingBookingCard booking={nextBooking} />
        </div>

        {/* PROFILE */}

        <ProfileCompletionCard profileData={profileData} />
      </div>

      {/* BOOKINGS */}

      <BookingTable />
    </DashboardLayout>
  );
};

export default UserDashboard;
