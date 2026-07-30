import DashboardLayout from "../../layouts/DashboardLayout";

import { useAdmin } from "../../contexts/AdminContext";


const ManageUsers = () => {
  const {
    users,

    handlePromoteBarber,
  } = useAdmin();

  // FILTER USERS

  const normalUsers =
    users.filter(
      (user) =>
        user.role === "user"
    );

  const barbers =
    users.filter(
      (user) =>
        user.role === "barber"
    );

  const admins =
    users.filter(
      (user) =>
        user.role === "admin"
    );

  return (
    <DashboardLayout>

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-3xl md:text-5xl font-bold">

          User Management

        </h1>

        <p className="text-gray-400 mt-3">

          Manage platform users, barbers, and administrative accounts.

        </p>

      </div>

      {/* STATS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">

        <div className="glass rounded-3xl p-6">

          <p className="text-gray-400 mb-2">

            Users

          </p>

          <h2 className="text-4xl font-bold">

            {normalUsers.length}

          </h2>

        </div>

        <div className="glass rounded-3xl p-6">

          <p className="text-gray-400 mb-2">

            Barbers

          </p>

          <h2 className="text-4xl font-bold text-orange-400">

            {barbers.length}

          </h2>

        </div>

        <div className="glass rounded-3xl p-6">

          <p className="text-gray-400 mb-2">

            Admins

          </p>

          <h2 className="text-4xl font-bold text-purple-400">

            {admins.length}

          </h2>

        </div>

      </div>

      {/* USERS */}

      <div className="glass rounded-3xl p-6 md:p-8 mb-10">

        <div className="flex items-center justify-between mb-8">

          <div>

            <h2 className="text-2xl md:text-3xl font-bold">

              Users

            </h2>

            <p className="text-gray-400 mt-2">

              Manage customer accounts.

            </p>

          </div>

          <span className="bg-blue-500 px-4 py-2 rounded-full text-sm">

            {normalUsers.length}

          </span>

        </div>

        {normalUsers.length ===
        0 ? (

          <div className="text-center text-gray-400 py-10">

            No users available.

          </div>

        ) : (

          <div className="grid gap-6">

            {normalUsers.map(
              (user) => (

                <div
                  key={user.id}
                  className="border border-white/10 rounded-3xl p-5 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6"
                >

                  {/* LEFT */}

                  <div>

                    <h3 className="text-xl font-semibold mb-2">

                      {
                        user.name ||
                        "User"
                      }

                    </h3>

                    <div className="space-y-2 text-gray-400 text-sm">

                      <p>
                        Email:{" "}
                        {user.email}
                      </p>

                      <p>
                        Phone:{" "}
                        {user.phone ||
                          "N/A"}
                      </p>

                      <p>
                        Location:{" "}
                        {user.location ||
                          "N/A"}
                      </p>

                    </div>

                  </div>

                  {/* ACTIONS */}

                  <div className="flex flex-wrap gap-3">

                    <button
                      onClick={() =>
                        handlePromoteBarber(
                          user.id
                        )
                      }
                      className="bg-green-500 hover:bg-green-600 px-5 py-3 rounded-full transition font-medium"
                    >

                      Promote to Barber

                    </button>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </div>

      {/* BARBERS */}

      <div className="glass rounded-3xl p-6 md:p-8 mb-10">

        <div className="flex items-center justify-between mb-8">

          <div>

            <h2 className="text-2xl md:text-3xl font-bold">

              Barbers

            </h2>

            <p className="text-gray-400 mt-2">

              Active operational barber accounts.

            </p>

          </div>

          <span className="bg-orange-500 px-4 py-2 rounded-full text-sm">

            {barbers.length}

          </span>

        </div>

        {barbers.length ===
        0 ? (

          <div className="text-center text-gray-400 py-10">

            No barbers available.

          </div>

        ) : (

          <div className="grid gap-6">

            {barbers.map(
              (barber) => (

                <div
                  key={barber.id}
                  className="border border-white/10 rounded-3xl p-5 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6"
                >

                  {/* LEFT */}

                  <div>

                    <h3 className="text-xl font-semibold mb-2">

                      {
                        barber.name ||
                        "Barber"
                      }

                    </h3>

                    <div className="space-y-2 text-gray-400 text-sm">

                      <p>
                        Email:{" "}
                        {
                          barber.email
                        }
                      </p>

                      <p>
                        Specialization:{" "}
                        {
                          barber.specialization ||
                          "N/A"
                        }
                      </p>

                      <p>
                        Experience:{" "}
                        {
                          barber.experience ||
                          "N/A"
                        }{" "}
                        years
                      </p>

                    </div>

                  </div>

                  {/* ROLE */}

                  <span className="bg-orange-500 px-5 py-3 rounded-full text-sm w-fit">

                    Barber

                  </span>

                </div>

              )
            )}

          </div>

        )}

      </div>

      {/* ADMINS */}

      <div className="glass rounded-3xl p-6 md:p-8">

        <div className="flex items-center justify-between mb-8">

          <div>

            <h2 className="text-2xl md:text-3xl font-bold">

              Admins

            </h2>

            <p className="text-gray-400 mt-2">

              Platform administrative accounts.

            </p>

          </div>

          <span className="bg-purple-500 px-4 py-2 rounded-full text-sm">

            {admins.length}

          </span>

        </div>

        {admins.length ===
        0 ? (

          <div className="text-center text-gray-400 py-10">

            No admins available.

          </div>

        ) : (

          <div className="grid gap-6">

            {admins.map(
              (admin) => (

                <div
                  key={admin.id}
                  className="border border-white/10 rounded-3xl p-5 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6"
                >

                  {/* LEFT */}

                  <div>

                    <h3 className="text-xl font-semibold mb-2">

                      {
                        admin.name ||
                        "Admin"
                      }

                    </h3>

                    <div className="space-y-2 text-gray-400 text-sm">

                      <p>
                        Email:{" "}
                        {
                          admin.email
                        }
                      </p>

                    </div>

                  </div>

                  {/* ROLE */}

                  <span className="bg-purple-500 px-5 py-3 rounded-full text-sm w-fit">

                    Admin

                  </span>

                </div>

              )
            )}

          </div>

        )}

      </div>

    </DashboardLayout>
  );
};

export default ManageUsers;