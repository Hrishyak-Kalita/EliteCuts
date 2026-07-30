
import DashboardLayout from "../../layouts/DashboardLayout";

import { useProfile } from "../../contexts/ProfileContext";

const AdminOperations = () => {

  const {
    profileData,
  } = useProfile();

  return (
    <DashboardLayout>

      <div className="mb-10">

        <h1 className="text-4xl md:text-5xl font-bold">

          Operations

        </h1>

        <p className="text-gray-400 mt-3">

          Monitor platform activities, approvals, and operational actions.

        </p>

      </div>

      {/* OPERATION CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="glass rounded-3xl p-6">

          <h2 className="text-2xl font-bold mb-3">

            Barber Approvals

          </h2>

          <p className="text-gray-400">

            Review and approve barber applications.

          </p>

        </div>

        <div className="glass rounded-3xl p-6">

          <h2 className="text-2xl font-bold mb-3">

            Cancelled Appointments

          </h2>

          <p className="text-gray-400">

            Monitor appointment cancellation activities.

          </p>

        </div>

        <div className="glass rounded-3xl p-6">

          <h2 className="text-2xl font-bold mb-3">

            Account Monitoring

          </h2>

          <p className="text-gray-400">

            Suspend or reactivate platform accounts.

          </p>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default AdminOperations;

