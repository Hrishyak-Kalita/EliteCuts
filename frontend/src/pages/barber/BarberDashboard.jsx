import { useMemo } from "react";
import {
  CalendarCheck,
  CheckCircle,
  DollarSign,
  Clock3,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import { useBarber } from "../../contexts/BarberContext";
import { useProfile } from "../../contexts/ProfileContext";
import { formatCurrency } from "../../utils/formatCurrency";
import getBookingStatus from "../../utils/getBookingStatus";

const BarberDashboard = () => {
  const { assignedBookings = [] } = useBarber();
  const { profileData } = useProfile();

  const skills = profileData?.skills ?? [];

  /**
   * Indian Date
   */

  const indianToday = useMemo(() => {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
    }).format(new Date());
  }, []);

  /**
   * Booking Statistics
   */

  const {
    confirmedBookings,
    completedBookings,
    todaysBookings,
    todayEarnings,
    monthlyEarnings,
    totalEarnings,
    nextAppointment,
  } = useMemo(() => {
    const confirmed = assignedBookings.filter(
      (booking) =>
        getBookingStatus(booking) === "confirmed",
    );

    const completed = assignedBookings.filter(
      (booking) =>
        getBookingStatus(booking) === "completed",
    );

    const todays = confirmed.filter(
      (booking) =>
        booking.date === indianToday,
    );

    const todayIncome = completed
      .filter(
        (booking) =>
          booking.date === indianToday,
      )
      .reduce(
        (total, booking) =>
          total +
          (booking.barberEarning || 0),
        0,
      );

    const currentMonth =
      new Date().getMonth();

    const currentYear =
      new Date().getFullYear();

    const monthIncome = completed
      .filter((booking) => {
        const bookingDate = new Date(
          booking.date,
        );

        return (
          bookingDate.getMonth() ===
            currentMonth &&
          bookingDate.getFullYear() ===
            currentYear
        );
      })
      .reduce(
        (total, booking) =>
          total +
          (booking.barberEarning || 0),
        0,
      );

    const totalIncome = completed.reduce(
      (total, booking) =>
        total +
        (booking.barberEarning || 0),
      0,
    );

    const upcoming = [...confirmed].sort(
      (a, b) =>
        new Date(
          `${a.date} ${a.slot}`,
        ) -
        new Date(
          `${b.date} ${b.slot}`,
        ),
    )[0];

    return {
      confirmedBookings: confirmed,
      completedBookings: completed,
      todaysBookings: todays,
      todayEarnings: todayIncome,
      monthlyEarnings: monthIncome,
      totalEarnings: totalIncome,
      nextAppointment: upcoming,
    };
  }, [assignedBookings, indianToday]);

  return (
    <DashboardLayout>
      {/* HEADER */}

      <section className="mb-10">
        <h1 className="text-4xl md:text-5xl font-bold">
          Dashboard
        </h1>

        <p className="mt-3 text-gray-400">
          Welcome back,{" "}
          {profileData?.name ||
            "Barber"}
        </p>
      </section>

      {/* OVERVIEW */}

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-5">
          Overview
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="glass rounded-3xl p-6">
            <CalendarCheck
              size={30}
              className="mb-4 text-orange-400"
            />

            <p className="text-gray-400 mb-2">
              Active Appointments
            </p>

            <h2 className="text-4xl font-bold">
              {confirmedBookings.length}
            </h2>
          </div>

          <div className="glass rounded-3xl p-6">
            <Clock3
              size={30}
              className="mb-4 text-blue-400"
            />

            <p className="text-gray-400 mb-2">
              Today's Sessions
            </p>

            <h2 className="text-4xl font-bold">
              {todaysBookings.length}
            </h2>
          </div>

          <div className="glass rounded-3xl p-6">
            <CheckCircle
              size={30}
              className="mb-4 text-green-400"
            />

            <p className="text-gray-400 mb-2">
              Availability
            </p>

            <h2 className="text-2xl font-bold">
              {profileData?.availability
                ? "Available"
                : "Offline"}
            </h2>
          </div>
        </div>
      </section>


            {/* EARNINGS */}

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-5">
          Earnings
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="glass rounded-3xl p-6">
            <DollarSign
              size={30}
              className="mb-4 text-yellow-400"
            />

            <p className="text-gray-400 mb-2">
              Today's Earnings
            </p>

            <h2 className="text-3xl font-bold text-yellow-400">
              {formatCurrency(todayEarnings)}
            </h2>
          </div>

          <div className="glass rounded-3xl p-6">
            <DollarSign
              size={30}
              className="mb-4 text-orange-400"
            />

            <p className="text-gray-400 mb-2">
              Monthly Earnings
            </p>

            <h2 className="text-3xl font-bold text-orange-400">
              {formatCurrency(monthlyEarnings)}
            </h2>
          </div>

          <div className="glass rounded-3xl p-6">
            <DollarSign
              size={30}
              className="mb-4 text-green-400"
            />

            <p className="text-gray-400 mb-2">
              Total Earnings
            </p>

            <h2 className="text-3xl font-bold text-green-400">
              {formatCurrency(totalEarnings)}
            </h2>
          </div>
        </div>
      </section>

      {/* NEXT APPOINTMENT */}

      <section className="glass rounded-3xl p-8 mb-10">
        <h2 className="text-2xl font-bold mb-6">
          Next Appointment
        </h2>

        {!nextAppointment ? (
          <div className="text-gray-400">
            No upcoming appointments.
          </div>
        ) : (
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">
              {nextAppointment.service}
            </h3>

            <div className="grid gap-3 text-gray-300 sm:grid-cols-2">
              <div>
                <span className="font-medium text-white">
                  Customer:
                </span>{" "}
                {nextAppointment.userName}
              </div>

              <div>
                <span className="font-medium text-white">
                  Date:
                </span>{" "}
                {nextAppointment.date}
              </div>

              <div>
                <span className="font-medium text-white">
                  Slot:
                </span>{" "}
                {nextAppointment.slot}
              </div>

              <div>
                <span className="font-medium text-white">
                  Status:
                </span>{" "}
                <span className="text-green-400 capitalize">
                  {getBookingStatus(
                    nextAppointment,
                  )}
                </span>
              </div>
            </div>
          </div>
        )}
      </section>

            {/* SKILLS */}

      <section className="glass rounded-3xl p-8">
        <h2 className="text-2xl font-bold mb-6">
          Skills & Expertise
        </h2>

        {skills.length === 0 ? (
          <div className="text-gray-400">
            No skills added yet.
          </div>
        ) : (
          <div className="flex flex-wrap gap-4">
            {skills.map((skill) => (
              <div
                key={skill}
                className="
                  px-5
                  py-3
                  rounded-2xl
                  border
                  border-orange-500/20
                  bg-orange-500/10
                  transition-colors
                  duration-200
                  hover:bg-orange-500/20
                "
              >
                {skill}
              </div>
            ))}
          </div>
        )}
      </section>
    </DashboardLayout>
  );
};

export default BarberDashboard;