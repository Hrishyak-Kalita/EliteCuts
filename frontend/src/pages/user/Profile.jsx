import {
  useEffect,
  useState,
} from "react";

import toast from "react-hot-toast";

import DashboardLayout from "../../layouts/DashboardLayout";

import { useProfile } from "../../contexts/ProfileContext";

const Profile = () => {
  const {
    profileData,

    updateProfileData,

    loading,
  } = useProfile();

  const [formData,
    setFormData] =
    useState({
      name: "",

      email: "",

      phone: "",

      gender: "",

      location: "",

      preferredBarber: "",
    });

  const [saving,
    setSaving] =
    useState(false);

  // LOAD PROFILE DATA

  useEffect(() => {

    if (!profileData) {
      return;
    }

    setFormData({
      name:
        profileData.name ||
        "",

      email:
        profileData.email ||
        "",

      phone:
        profileData.phone ||
        "",

      gender:
        profileData.gender ||
        "",

      location:
        profileData.location ||
        "",

      preferredBarber:
        profileData.preferredBarber ||
        "",
    });

  }, [profileData]);

  // HANDLE CHANGE

  const handleChange = (
    e
  ) => {
    setFormData({
      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };

  // SAVE PROFILE

  const handleSave =
    async () => {
      try {
        setSaving(true);

        await updateProfileData(
          formData
        );

        toast.success(
          "Profile updated successfully"
        );

      } catch (error) {

        toast.error(
          error.message
        );

      } finally {
        setSaving(false);
      }
    };

  // LOADING

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] flex items-center justify-center text-white">

        Loading Profile...

      </div>
    );
  }

  return (
    <DashboardLayout>

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-3xl md:text-5xl font-bold">

          My Profile

        </h1>

        <p className="text-gray-400 mt-3">

          Manage your personal information and grooming preferences.

        </p>

      </div>

      {/* PROFILE CARD */}

      <div className="glass rounded-3xl p-6 md:p-10 max-w-4xl">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* NAME */}

          <div>

            <label className="block mb-2 text-sm text-gray-400">

              Full Name

            </label>

            <input
              type="text"
              name="name"
              value={
                formData.name
              }
              onChange={
                handleChange
              }
              className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
            />

          </div>

          {/* EMAIL */}

          <div>

            <label className="block mb-2 text-sm text-gray-400">

              Email Address

            </label>

            <input
              type="email"
              name="email"
              value={
                formData.email
              }
              disabled
              className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 opacity-60 cursor-not-allowed"
            />

          </div>

          {/* PHONE */}

          <div>

            <label className="block mb-2 text-sm text-gray-400">

              Phone Number

            </label>

            <input
              type="text"
              name="phone"
              value={
                formData.phone
              }
              onChange={
                handleChange
              }
              placeholder="Enter phone number"
              className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
            />

          </div>

          {/* GENDER */}

          <div>

            <label className="block mb-2 text-sm text-gray-400">

              Gender

            </label>

            <select
              name="gender"
              value={
                formData.gender
              }
              onChange={
                handleChange
              }
              className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
            >

              <option value="">
                Select Gender
              </option>

              <option value="Male">
                Male
              </option>

              <option value="Female">
                Female
              </option>

              <option value="Other">
                Other
              </option>

            </select>

          </div>

          {/* LOCATION */}

          <div>

            <label className="block mb-2 text-sm text-gray-400">

              Location

            </label>

            <input
              type="text"
              name="location"
              value={
                formData.location
              }
              onChange={
                handleChange
              }
              placeholder="Enter your location"
              className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
            />

          </div>

          {/* PREFERRED BARBER */}

          <div>

            <label className="block mb-2 text-sm text-gray-400">

              Preferred Barber

            </label>

            <input
              type="text"
              name="preferredBarber"
              value={
                formData.preferredBarber
              }
              onChange={
                handleChange
              }
              placeholder="Preferred barber"
              className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
            />

          </div>

        </div>

        {/* SAVE BUTTON */}

        <button
          onClick={handleSave}
          disabled={saving}
          className="mt-8 bg-orange-500 hover:bg-orange-600 transition px-8 py-4 rounded-2xl font-semibold disabled:opacity-60"
        >

          {saving
            ? "Saving..."
            : "Save Changes"}

        </button>

      </div>

    </DashboardLayout>
  );
};

export default Profile;