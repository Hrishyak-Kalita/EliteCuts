import { useState, useEffect } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import { useProfile } from "../../contexts/ProfileContext";

import { useServices } from "../../contexts/ServiceContext";

import toast from "react-hot-toast";

const BarberProfile = () => {

  const {
    profileData,
    updateProfileData,
  } = useProfile();

  const {
    services,
  } = useServices();

  const [formData,
    setFormData] =
    useState({
      specialization: "",
      experience: "",
      bio: "",
      availability: true,
      skills: [],
    });

  // PREFILL

  useEffect(() => {

    if (profileData) {

      setFormData({
        specialization:
          profileData?.specialization || "",

        experience:
          profileData?.experience || "",

        bio:
          profileData?.bio || "",

        availability:
          profileData?.availability ?? true,

        skills:
          profileData?.skills || [],
      });
    }

  }, [profileData]);

  // CHANGE

  const handleChange =
    (e) => {

      const {
        name,
        value,
        type,
        checked,
      } = e.target;

      setFormData((prev) => ({
        ...prev,

        [name]:
          type === "checkbox"
            ? checked
            : value,
      }));
    };

  // SKILL TOGGLE

  const handleSkillToggle =
    (serviceTitle) => {

      setFormData((prev) => {

        const alreadyExists =
          prev.skills.includes(
            serviceTitle,
          );

        return {
          ...prev,

          skills:
            alreadyExists
              ? prev.skills.filter(
                  (skill) =>
                    skill !== serviceTitle,
                )
              : [
                  ...prev.skills,
                  serviceTitle,
                ],
        };
      });
    };

  // SAVE

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        await updateProfileData(
          formData,
        );

        toast.success(
          "Barber profile updated",
        );

      } catch (error) {

        toast.error(
          error.message,
        );
      }
    };

  return (
    <DashboardLayout>

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-4xl md:text-5xl font-bold">

          Barber Profile

        </h1>

        <p className="text-gray-400 mt-3 max-w-3xl">

          Manage your professional profile, services expertise, and booking availability.

        </p>

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

        {/* LEFT */}

        <div className="glass rounded-3xl p-8 h-fit">

          <div className="flex flex-col items-center text-center">

            <img
              src={
                profileData?.photoURL ||
                `https://ui-avatars.com/api/?name=${
                  profileData?.name || "Barber"
                }&background=f97316&color=fff`
              }
              alt="Barber"
              className="w-32 h-32 rounded-3xl object-cover border-2 border-orange-500 mb-6"
            />

            <h2 className="text-3xl font-bold mb-2">

              {
                profileData?.name ||
                "Barber"
              }

            </h2>

            <p className="text-orange-400 mb-5">

              {
                formData.specialization ||
                "Professional Barber"
              }

            </p>

            <span
              className={`px-5 py-3 rounded-full text-sm ${
                formData.availability
                  ? "bg-green-500"
                  : "bg-red-500"
              }`}
            >

              {
                formData.availability
                  ? "Available"
                  : "Unavailable"
              }

            </span>

          </div>

        </div>

        {/* RIGHT */}

        <div className="xl:col-span-2 glass rounded-3xl p-8">

          <form
            onSubmit={handleSubmit}
            className="space-y-8"
          >

            {/* SPECIALIZATION */}

            <div>

              <label className="block mb-3 text-gray-400">

                Specialization

              </label>

              <input
                type="text"
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                placeholder="Fade Specialist"
                className="w-full bg-transparent border border-white/10 rounded-2xl px-5 py-4 outline-none"
              />

            </div>

            {/* EXPERIENCE */}

            <div>

              <label className="block mb-3 text-gray-400">

                Experience

              </label>

              <input
                type="number"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="5"
                className="w-full bg-transparent border border-white/10 rounded-2xl px-5 py-4 outline-none"
              />

            </div>

            {/* BIO */}

            <div>

              <label className="block mb-3 text-gray-400">

                Professional Bio

              </label>

              <textarea
                rows={5}
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tell customers about your expertise..."
                className="w-full bg-transparent border border-white/10 rounded-2xl px-5 py-4 outline-none resize-none"
              />

            </div>

            {/* SKILLS */}

            <div>

              <label className="block mb-5 text-gray-400">

                Services You Can Perform

              </label>

              <div className="grid sm:grid-cols-2 gap-4">

                {services.map((service) => {

                  const selected =
                    formData.skills.includes(
                      service.title,
                    );

                  return (

                    <button
                      type="button"
                      key={service.id}
                      onClick={() =>
                        handleSkillToggle(
                          service.title,
                        )
                      }
                      className={`p-5 rounded-2xl border text-left transition ${
                        selected
                          ? "bg-orange-500 border-orange-500"
                          : "border-white/10 hover:border-orange-500"
                      }`}
                    >

                      <h3 className="font-semibold mb-2">

                        {service.title}

                      </h3>

                      <p className="text-sm text-gray-300">

                        {service.duration}

                      </p>

                    </button>
                  );
                })}

              </div>

            </div>

            {/* AVAILABILITY */}

            <div className="flex items-center justify-between glass rounded-2xl p-5">

              <div>

                <h3 className="text-xl font-semibold mb-1">

                  Availability

                </h3>

                <p className="text-gray-400 text-sm">

                  Toggle your booking availability.

                </p>

              </div>

              <label className="relative inline-flex items-center cursor-pointer">

                <input
                  type="checkbox"
                  name="availability"
                  checked={formData.availability}
                  onChange={handleChange}
                  className="sr-only peer"
                />

                <div className="w-14 h-8 bg-gray-700 rounded-full peer peer-checked:bg-orange-500 transition"></div>

                <div className="absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition peer-checked:translate-x-6"></div>

              </label>

            </div>

            {/* BUTTON */}

            <button
              className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-2xl transition font-medium"
            >

              Save Barber Profile

            </button>

          </form>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default BarberProfile;