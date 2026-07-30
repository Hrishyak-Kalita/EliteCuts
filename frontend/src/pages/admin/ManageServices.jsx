import { useState } from "react";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

import {
  Star,
  Pencil,
  Trash2,
  Power,
  X,
  UploadCloud,
  IndianRupee,
  Clock3,
  Layers3,
} from "lucide-react";

import toast from "react-hot-toast";

import DashboardLayout from "../../layouts/DashboardLayout";

import { db } from "../../services/firebase";

import { useServices } from "../../contexts/ServiceContext";

import { formatCurrency } from "../../utils/formatCurrency";

const ManageServices = () => {

  const {
    services,
    toggleFeatured,
    toggleActive,
  } = useServices();

  const [loading,
    setLoading] =
    useState(false);

  const [uploading,
    setUploading] =
    useState(false);

  const [editModal,
    setEditModal] =
    useState(false);

  const [selectedService,
    setSelectedService] =
    useState(null);

  const [formData,
    setFormData] =
    useState({
      title: "",
      category: "",
      price: "",
      duration: "",
      image: "",
      description: "",
    });

  // HANDLE CHANGE

  const handleChange =
    (e) => {

      setFormData({
        ...formData,

        [e.target.name]:
          e.target.value,
      });
    };

  // IMAGE UPLOAD

  const handleImageUpload =
    async (e) => {

      const file =
        e.target.files[0];

      if (!file) return;

      try {

        setUploading(true);

        const data =
          new FormData();

        data.append(
          "file",
          file,
        );

        data.append(
          "upload_preset",
          import.meta.env
            .VITE_CLOUDINARY_UPLOAD_PRESET,
        );

        const response =
          await fetch(
            `https://api.cloudinary.com/v1_1/${
              import.meta.env
                .VITE_CLOUDINARY_CLOUD_NAME
            }/image/upload`,
            {
              method: "POST",

              body: data,
            },
          );

        const result =
          await response.json();

        setFormData({
          ...formData,

          image:
            result.secure_url,
        });

        toast.success(
          "Image uploaded successfully",
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Image upload failed",
        );

      } finally {

        setUploading(false);
      }
    };

  // ADD SERVICE

  const handleAddService =
    async (e) => {

      e.preventDefault();

      try {

        setLoading(true);

        await addDoc(
          collection(
            db,
            "services",
          ),
          {
            ...formData,

            price:
              Number(
                formData.price,
              ),

            featured:
              false,

            isActive:
              true,

            createdAt:
              new Date().toISOString(),
          },
        );

        toast.success(
          "Service added successfully",
        );

        setFormData({
          title: "",
          category: "",
          price: "",
          duration: "",
          image: "",
          description: "",
        });

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to add service",
        );

      } finally {

        setLoading(false);
      }
    };

  // DELETE SERVICE

  const handleDeleteService =
    async (
      serviceId,
    ) => {

      try {

        await deleteDoc(
          doc(
            db,
            "services",
            serviceId,
          ),
        );

        toast.success(
          "Service deleted",
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to delete service",
        );
      }
    };

  // EDIT OPEN

  const handleEditOpen =
    (service) => {

      setSelectedService(
        service,
      );

      setFormData({
        title:
          service.title,

        category:
          service.category,

        price:
          service.price,

        duration:
          service.duration,

        image:
          service.image,

        description:
          service.description,
      });

      setEditModal(
        true,
      );
    };

  // UPDATE SERVICE

  const handleUpdateService =
    async (e) => {

      e.preventDefault();

      try {

        setLoading(true);

        await updateDoc(
          doc(
            db,
            "services",
            selectedService.id,
          ),
          {
            ...formData,

            price:
              Number(
                formData.price,
              ),
          },
        );

        toast.success(
          "Service updated successfully",
        );

        setEditModal(
          false,
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to update service",
        );

      } finally {

        setLoading(false);
      }
    };

  return (
    <DashboardLayout>

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-4xl md:text-5xl font-bold">

          Manage Services

        </h1>

        <p className="text-gray-400 mt-3">

          Create, manage, and control salon services across the platform.

        </p>

      </div>

      {/* ADD SERVICE */}

      <div className="glass rounded-3xl p-6 md:p-8 mb-10">

        <div className="mb-8">

          <h2 className="text-2xl font-bold">

            Add New Service

          </h2>

          <p className="text-gray-400 mt-2">

            Add premium salon and grooming services for customers.

          </p>

        </div>

        <form
          onSubmit={
            handleAddService
          }
          className="grid md:grid-cols-2 gap-6"
        >

          {/* TITLE */}

          <input
            type="text"
            name="title"
            value={
              formData.title
            }
            onChange={
              handleChange
            }
            placeholder="Service Title"
            required
            className="bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none"
          />

          {/* CATEGORY */}

          <input
            type="text"
            name="category"
            value={
              formData.category
            }
            onChange={
              handleChange
            }
            placeholder="Category"
            required
            className="bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none"
          />

          {/* PRICE */}

          <div className="relative">

            <IndianRupee
              size={18}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="number"
              name="price"
              value={
                formData.price
              }
              onChange={
                handleChange
              }
              placeholder="Price"
              required
              className="w-full bg-black/20 border border-white/10 rounded-2xl pl-12 pr-5 py-4 outline-none"
            />

          </div>

          {/* DURATION */}

          <div className="relative">

            <Clock3
              size={18}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              name="duration"
              value={
                formData.duration
              }
              onChange={
                handleChange
              }
              placeholder="Duration"
              required
              className="w-full bg-black/20 border border-white/10 rounded-2xl pl-12 pr-5 py-4 outline-none"
            />

          </div>

          {/* IMAGE */}

          <div className="md:col-span-2">

            <label className="block mb-3 text-gray-400">

              Upload Service Image

            </label>

            <label className="flex items-center justify-center gap-3 border border-dashed border-orange-500 rounded-2xl py-8 cursor-pointer hover:bg-orange-500/10 transition">

              <UploadCloud size={24} />

              <span>

                {
                  uploading
                    ? "Uploading..."
                    : "Choose Image"
                }

              </span>

              <input
                type="file"
                accept="image/*"
                hidden
                onChange={
                  handleImageUpload
                }
              />

            </label>

          </div>

          {/* PREVIEW */}

          {formData.image && (

            <div className="md:col-span-2">

              <img
                src={
                  formData.image
                }
                alt="Preview"
                className="w-full h-72 object-cover rounded-3xl border border-white/10"
              />

            </div>
          )}

          {/* DESCRIPTION */}

          <textarea
            name="description"
            value={
              formData.description
            }
            onChange={
              handleChange
            }
            placeholder="Service Description"
            required
            rows={4}
            className="md:col-span-2 bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none resize-none"
          />

          {/* BUTTON */}

          <button
            disabled={
              loading ||
              uploading
            }
            className="md:col-span-2 bg-orange-500 hover:bg-orange-600 py-4 rounded-2xl font-semibold transition"
          >

            {loading
              ? "Adding Service..."
              : "Add Service"}

          </button>

        </form>

      </div>

      {/* SERVICES */}

      <div className="glass rounded-3xl p-6 md:p-8">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

          <div>

            <h2 className="text-3xl font-bold">

              Available Services

            </h2>

            <p className="text-gray-400 mt-2">

              Manage active salon and grooming services.

            </p>

          </div>

          <div className="bg-orange-500 px-5 py-3 rounded-2xl text-sm font-medium w-fit">

            {services.length} Services

          </div>

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {services.map(
            (service) => (

              <div
                key={
                  service.id
                }
                className="bg-black/20 border border-white/10 rounded-3xl overflow-hidden"
              >

                {/* IMAGE */}

                <img
                  src={
                    service.image
                  }
                  alt={
                    service.title
                  }
                  className="w-full h-64 object-cover"
                />

                {/* CONTENT */}

                <div className="p-6">

                  <div className="flex justify-between items-start gap-4 mb-5">

                    <div>

                      <h3 className="text-2xl font-semibold mb-2">

                        {
                          service.title
                        }

                      </h3>

                      <div className="flex items-center gap-2 text-gray-400 text-sm">

                        <Layers3 size={15} />

                        {
                          service.category
                        }

                      </div>

                    </div>

                    <div className="text-orange-400 font-bold text-lg whitespace-nowrap">

                      {
                        formatCurrency(
                          service.price,
                        )
                      }

                    </div>

                  </div>

                  {/* DETAILS */}

                  <div className="space-y-3 text-gray-400 mb-6">

                    <div className="flex items-center gap-2">

                      <Clock3 size={16} />

                      <span>

                        {
                          service.duration
                        }

                      </span>

                    </div>

                    <p className="line-clamp-3 leading-relaxed">

                      {
                        service.description
                      }

                    </p>

                  </div>

                  {/* ACTIONS */}

                  <div className="grid grid-cols-2 gap-3">

                    <button
                      onClick={() =>
                        toggleFeatured(
                          service.id,
                          service.featured,
                        )
                      }
                      className={`flex items-center justify-center gap-2 py-3 rounded-2xl transition ${
                        service.featured
                          ? "bg-yellow-500 text-black"
                          : "bg-black/20 hover:bg-yellow-500 hover:text-black"
                      }`}
                    >

                      <Star size={16} />

                      Featured

                    </button>

                    <button
                      onClick={() =>
                        toggleActive(
                          service.id,
                          service.isActive !== false,
                        )
                      }
                      className={`flex items-center justify-center gap-2 py-3 rounded-2xl transition ${
                        service.isActive !== false
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`}
                    >

                      <Power size={16} />

                      {
                        service.isActive !== false
                          ? "Active"
                          : "Inactive"
                      }

                    </button>

                    <button
                      onClick={() =>
                        handleEditOpen(
                          service,
                        )
                      }
                      className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 py-3 rounded-2xl transition"
                    >

                      <Pencil size={16} />

                      Edit

                    </button>

                    <button
                      onClick={() =>
                        handleDeleteService(
                          service.id,
                        )
                      }
                      className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 py-3 rounded-2xl transition"
                    >

                      <Trash2 size={16} />

                      Delete

                    </button>

                  </div>

                </div>

              </div>
            ),
          )}

        </div>

      </div>

      {/* EDIT MODAL */}

      {editModal && (

        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6">

          <div className="glass w-full max-w-3xl rounded-3xl p-8 relative overflow-y-auto max-h-[95vh]">

            {/* CLOSE */}

            <button
              onClick={() =>
                setEditModal(
                  false,
                )
              }
              className="absolute top-5 right-5"
            >

              <X size={24} />

            </button>

            {/* HEADER */}

            <div className="mb-8">

              <h2 className="text-3xl font-bold">

                Edit Service

              </h2>

              <p className="text-gray-400 mt-2">

                Update service information and pricing.

              </p>

            </div>

            <form
              onSubmit={
                handleUpdateService
              }
              className="grid md:grid-cols-2 gap-6"
            >

              <input
                type="text"
                name="title"
                value={
                  formData.title
                }
                onChange={
                  handleChange
                }
                required
                className="bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none"
              />

              <input
                type="text"
                name="category"
                value={
                  formData.category
                }
                onChange={
                  handleChange
                }
                required
                className="bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none"
              />

              <div className="relative">

                <IndianRupee
                  size={18}
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="number"
                  name="price"
                  value={
                    formData.price
                  }
                  onChange={
                    handleChange
                  }
                  required
                  className="w-full bg-black/20 border border-white/10 rounded-2xl pl-12 pr-5 py-4 outline-none"
                />

              </div>

              <input
                type="text"
                name="duration"
                value={
                  formData.duration
                }
                onChange={
                  handleChange
                }
                required
                className="bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none"
              />

              <textarea
                name="description"
                value={
                  formData.description
                }
                onChange={
                  handleChange
                }
                rows={5}
                required
                className="md:col-span-2 bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none resize-none"
              />

              <button
                disabled={
                  loading
                }
                className="md:col-span-2 bg-orange-500 hover:bg-orange-600 py-4 rounded-2xl font-semibold transition"
              >

                {loading
                  ? "Updating..."
                  : "Update Service"}

              </button>

            </form>

          </div>

        </div>
      )}

    </DashboardLayout>
  );
};

export default ManageServices;