import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { PlusIcon, PencilIcon, TrashIcon, XMarkIcon } from "@heroicons/react/24/outline";

const API_BASE = "https://api.dr-deemaproducts.com/api";
const MAIN_CATS_API = `${API_BASE}/main-categories`;
const SUB_CATS_API = `${API_BASE}/sub-categories`;

export default function SubCategories() {
  const [subCategories, setSubCategories] = useState([]);
  const [mainCategories, setMainCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSub, setEditingSub] = useState(null);

  const [formData, setFormData] = useState({
    main_category_id: "",
    name_en: "",
    name_ar: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [mainRes, subRes] = await Promise.all([
          axios.get(MAIN_CATS_API),
          axios.get(SUB_CATS_API),
        ]);

        if (mainRes.data.status) setMainCategories(mainRes.data.data);
        if (subRes.data.status) setSubCategories(subRes.data.data);
      } catch (err) {
        Swal.fire("Error", "Failed to load data", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const openModal = (sub = null) => {
    setEditingSub(sub);
    if (sub) {
      setFormData({
        main_category_id: sub.main_category_id,
        name_en: sub.name_en,
        name_ar: sub.name_ar,
      });
    } else {
      setFormData({ main_category_id: "", name_en: "", name_ar: "" });
    }
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingSub(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingSub) {
        await axios.put(`${SUB_CATS_API}/${editingSub.id}`, formData);
        Swal.fire("Updated!", "Subcategory updated successfully", "success");
      } else {
        await axios.post(SUB_CATS_API, formData);
        Swal.fire("Added!", "Subcategory created successfully", "success");
      }
      closeModal();
      // Refresh subcategories
      const res = await axios.get(SUB_CATS_API);
      if (res.data.status) setSubCategories(res.data.data);
    } catch (err) {
      const msg = err.response?.data?.message || "Something went wrong";
      Swal.fire("Error", msg, "error");
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete Subcategory?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`${SUB_CATS_API}/${id}`);
        setSubCategories(prev => prev.filter(s => s.id !== id));
        Swal.fire("Deleted!", "Subcategory removed", "success");
      } catch (err) {
        Swal.fire("Error", "Failed to delete", "error");
      }
    }
  };

  const getMainCategoryName = (id) => {
    const cat = mainCategories.find(c => c.id === id);
    return cat ? cat.name_en : "Unknown";
  };

  return (
    <section className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Sub Categories</h1>
            <p className="text-gray-600 mt-2">Manage subcategories under main categories</p>
          </div>
          <button
            onClick={() => openModal()}
            className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-[#602B4F] to-[#975595] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition"
          >
            <PlusIcon className="w-6 h-6" />
            Add Subcategory
          </button>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-8 border-[#975595] border-t-transparent"></div>
          </div>
        ) : subCategories.length === 0 ? (
          <div className="text-center py-20 text-gray-500 text-xl">
            No subcategories yet. Create the first one!
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {subCategories.map((sub) => (
              <div
                key={sub.id}
                className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all group overflow-hidden"
              >
                <div className="bg-gradient-to-br from-[#602B4F]/10 to-[#975595]/10 p-6 border-b">
                  <h3 className="text-xl font-bold text-gray-900">{sub.name_en}</h3>
                  <p className="text-gray-600 mt-1">{sub.name_ar}</p>
                </div>

                <div className="p-6">
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Main Category</p>
                    <p className="font-semibold text-[#975595]">
                      {getMainCategoryName(sub.main_category_id)}
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => openModal(sub)}
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-100 text-blue-700 font-medium rounded-xl hover:bg-blue-200 transition"
                    >
                      <PencilIcon className="w-5 h-5" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(sub.id)}
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-red-100 text-red-700 font-medium rounded-xl hover:bg-red-200 transition"
                    >
                      <TrashIcon className="w-5 h-5" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Custom Modal */}
        {modalOpen && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-8 relative">
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition"
              >
                <XMarkIcon className="w-6 h-6 text-gray-600" />
              </button>

              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                {editingSub ? "Edit Subcategory" : "Add New Subcategory"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Main Category Select */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Main Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={formData.main_category_id}
                    onChange={(e) => setFormData({ ...formData, main_category_id: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#975595] focus:border-transparent"
                  >
                    <option value="">Select a main category</option>
                    {mainCategories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name_en} ({cat.name_ar})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Name English */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Name (English) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name_en}
                    onChange={(e) => setFormData({ ...formData, name_en: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#975595]"
                  />
                </div>

                {/* Name Arabic */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Name (Arabic) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    dir="rtl"
                    value={formData.name_ar}
                    onChange={(e) => setFormData({ ...formData, name_ar: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#975595]"
                  />
                </div>

                {/* Buttons */}
                <div className="flex gap-4 pt-6">
                  <button
                    type="submit"
                    className="flex-1 py-4 bg-gradient-to-r from-[#602B4F] to-[#975595] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition"
                  >
                    {editingSub ? "Update Subcategory" : "Create Subcategory"}
                  </button>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex-1 py-4 bg-gray-200 text-gray-800 font-bold rounded-xl hover:bg-gray-300 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}