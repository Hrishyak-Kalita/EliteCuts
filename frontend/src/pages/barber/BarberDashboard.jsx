
import {
  CalendarCheck,
  CheckCircle,
  DollarSign,
  Clock3,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";

import { useBarber } from "../../context/BarberContext";

import { useProfile } from "../../context/ProfileContext";

import { formatCurrency } from "../../utils/formatCurrency";

import getBookingStatus from "../../utils/getBookingStatus";

const BarberDashboard = () => {

  const {
    assignedBookings,
  } = useBarber();

  const {
    profileData,
  } = useProfile();

  const skills =
    profileData?.skills || [];

  // FILTERS

  const confirmedBookings =
    assignedBookings.filter(
      (booking) =>
        getBookingStatus(booking) === "confirmed"
    );

  const completedBookings =
    assignedBookings.filter(
      (booking) =>
        getBookingStatus(booking) === "completed"
    );

  // INDIA DATE

  const indianToday =
    new Intl.DateTimeFormat(
      "en-CA",
      {
        timeZone: "Asia/Kolkata",
      },
    ).format(new Date());

  // TODAY BOOKINGS

  const todaysBookings =
    confirmedBookings.filter(
      (booking) =>
        booking.date === indianToday,
    );

  // EARNINGS

  const todayEarnings =
    completedBookings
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

  const totalEarnings =
    completedBookings.reduce(
      (total, booking) =>
        total +
        (booking.barberEarning || 0),
      0,
    );

  const currentMonth =
    new Date().getMonth();

  const currentYear =
    new Date().getFullYear();

  const monthlyEarnings =
    completedBookings
      .filter((booking) => {

        const bookingDate =
          new Date(booking.date);

        return (
          bookingDate.getMonth() === currentMonth &&
          bookingDate.getFullYear() === currentYear
        );
      })
      .reduce(
        (total, booking) =>
          total +
          (booking.barberEarning || 0),
        0,
      );

  // NEXT APPOINTMENT

  const nextAppointment =
    [...confirmedBookings]
      .sort(
        (a, b) =>
          new Date(
            `${a.date} ${a.slot}`
          ) -
          new Date(
            `${b.date} ${b.slot}`
          ),
      )[0];

  return (
    <DashboardLayout>

      <div className="mb-10">

        <h1 className="text-4xl md:text-5xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-400 mt-3">
          Welcome back,
          {" "}
          {
            profileData?.name ||
            "Barber"
          }
        </p>

      </div>

      {/* OVERVIEW */}

      <div className="mb-8">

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
              {
                profileData?.availability
                  ? "Available"
                  : "Offline"
              }
            </h2>

          </div>

        </div>

      </div>

      {/* EARNINGS */}

      <div className="mb-8">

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

      </div>

      {/* NEXT APPOINTMENT */}

      <div className="glass rounded-3xl p-8 mb-8">

        <h2 className="text-2xl font-bold mb-6">
          Next Appointment
        </h2>

        {!nextAppointment ? (

          <div className="text-gray-400">
            No upcoming appointments.
          </div>

        ) : (

          <div className="space-y-3">

            <h3 className="text-2xl font-semibold">
              {nextAppointment.service}
            </h3>

            <p className="text-gray-400">
              Customer:
              {" "}
              {nextAppointment.userName}
            </p>

            <p className="text-gray-400">
              Date:
              {" "}
              {nextAppointment.date}
            </p>

            <p className="text-gray-400">
              Slot:
              {" "}
              {nextAppointment.slot}
            </p>

          </div>

        )}

      </div>

      {/* SKILLS */}

      <div className="glass rounded-3xl p-8">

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
                className="bg-orange-500/10 border border-orange-500/20 px-5 py-3 rounded-2xl"
              >
                {skill}
              </div>

            ))}

          </div>

        )}

      </div>

    </DashboardLayout>
  );
};

export default BarberDashboard;

