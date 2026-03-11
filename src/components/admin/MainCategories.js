import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { PlusIcon, PencilIcon, TrashIcon, XMarkIcon, CubeIcon } from "@heroicons/react/24/outline";

const API_URL = "https://api.dr-deemaproducts.com/api/main-categories";

export default function MainCategories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [formData, setFormData] = useState({
        name_en: "",
        name_ar: "",
        image: null,
    });
    const [previewImage, setPreviewImage] = useState(null);

    // Fetch all categories
    const fetchCategories = async () => {
        try {
            setLoading(true);
            const res = await axios.get(API_URL);
            if (res.data.status) {
                setCategories(res.data.data);
            }
        } catch (err) {
            Swal.fire("Error", "Failed to load categories", "error");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    // Open modal (Add or Edit)
    const openModal = (category = null) => {
        setEditingCategory(category);
        if (category) {
            setFormData({
                name_en: category.name_en,
                name_ar: category.name_ar,
                image: null,
            });
            setPreviewImage(category.image_url);
        } else {
            setFormData({ name_en: "", name_ar: "", image: null });
            setPreviewImage(null);
        }
        setIsModalOpen(true);
    };

    // Close modal
    const closeModal = () => {
        setIsModalOpen(false);
        setEditingCategory(null);
        setPreviewImage(null);
    };

    // Handle image preview
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({ ...formData, image: file });
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    // Submit form (Add or Update)
    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append("name_en", formData.name_en);
        data.append("name_ar", formData.name_ar);
        if (formData.image) data.append("image", formData.image);

        try {
            if (editingCategory) {
                await axios.put(`${API_URL}/${editingCategory.id}`, data);
                Swal.fire("Success!", "Category updated successfully", "success");
            } else {
                await axios.post(API_URL, data);
                Swal.fire("Success!", "Category added successfully", "success");
            }
            closeModal();
            fetchCategories();
        } catch (err) {
            Swal.fire("Error", err.response?.data?.message || "Something went wrong", "error");
        }
    };

    // Delete category
    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "This category will be deleted permanently!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!",
        });

        if (result.isConfirmed) {
            try {
                await axios.delete(`${API_URL}/${id}`);
                Swal.fire("Deleted!", "Category has been removed.", "success");
                fetchCategories();
            } catch (err) {
                Swal.fire("Error", "Failed to delete category", "error");
            }
        }
    };

    return (
        <section className="p-8 bg-gray-50 min-h-screen">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900">Main Categories</h1>
                        <p className="text-gray-600 mt-2">Manage your main product categories</p>
                    </div>
                    <button
                        onClick={() => openModal()}
                        className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-[#602B4F] to-[#975595] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition"
                    >
                        <PlusIcon className="w-6 h-6" />
                        Add New Category
                    </button>
                </div>

                {/* Loading */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-16 w-16 border-8 border-[#975595] border-t-transparent"></div>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {categories.map((cat) => (
                            <div
                                key={cat.id}
                                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group"
                            >
                                <div className="h-48 bg-gray-200 border-2 border-dashed border-gray-300">
                                    {cat.image_url ? (
                                        <img
                                            src={cat.image_url}
                                            alt={cat.name_en}
                                            className="w-full h-full object-cover group-hover:scale-105 transition"
                                        />
                                    ) : (
                                        <div className="flex items-center justify-center h-full text-gray-400">
                                            <CubeIcon className="w-16 h-16" />
                                        </div>
                                    )}
                                </div>

                                <div className="p-6">
                                    <h3 className="text-2xl font-bold text-gray-900">{cat.name_en}</h3>
                                    <p className="text-gray-600 mt-1">{cat.name_ar}</p>

                                    <div className="flex gap-3 mt-6">
                                        <button
                                            onClick={() => openModal(cat)}
                                            className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-100 text-blue-700 font-medium rounded-xl hover:bg-blue-200 transition"
                                        >
                                            <PencilIcon className="w-5 h-5" />
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(cat.id)}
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
                {isModalOpen && (
                    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
                        <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 relative">
                            <button
                                onClick={closeModal}
                                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition"
                            >
                                <XMarkIcon className="w-6 h-6 text-gray-600" />
                            </button>

                            <h2 className="text-3xl font-bold text-gray-900 mb-8">
                                {editingCategory ? "Edit Category" : "Add New Category"}
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Name (English)</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name_en}
                                        onChange={(e) => setFormData({ ...formData, name_en: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#975595] focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Name (Arabic)</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name_ar}
                                        onChange={(e) => setFormData({ ...formData, name_ar: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#975595] focus:border-transparent"
                                        dir="rtl"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Category Image</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-[#975595] file:text-white hover:file:bg-[#602B4F]"
                                    />
                                    {previewImage && (
                                        <img src={previewImage} alt="Preview" className="mt-4 w-full h-48 object-cover rounded-xl" />
                                    )}
                                </div>

                                <div className="flex gap-4 pt-6">
                                    <button
                                        type="submit"
                                        className="flex-1 py-4 bg-gradient-to-r from-[#602B4F] to-[#975595] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition"
                                    >
                                        {editingCategory ? "Update Category" : "Add Category"}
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