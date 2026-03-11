import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import {
    PencilIcon,
    TrashIcon,
    PlusIcon,
    XMarkIcon,
    TagIcon,
    CurrencyDollarIcon,
    InformationCircleIcon,
    LightBulbIcon,
    HeartIcon,
    BeakerIcon,
} from "@heroicons/react/24/outline";

const MySwal = withReactContent(Swal);
const API_BASE = "https://api.dr-deemaproducts.com/api";

export default function Products() {
    const [products, setProducts] = useState([]);
    const [mainCategories, setMainCategories] = useState([]);
    const [subCategories, setSubCategories] = useState([]);
    const [filteredSubCategories, setFilteredSubCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    const [formData, setFormData] = useState({
        main_category_id: "",
        sub_category_id: "",
        name_en: "",
        name_ar: "",
        price: "",
        discount: "",
        details_en: "",
        details_ar: "",
        usage_en: "",
        usage_ar: "",
        benefits_en: "",
        benefits_ar: "",
        ingredients_en: "",
        ingredients_ar: "",
        main_image: null,
        gallery_images: [],
    });

    // جلب المنتجات
    const fetchProducts = async () => {
        try {
            const res = await axios.get(`${API_BASE}/products`);
            setProducts(res.data);
        } catch (err) {
            MySwal.fire("Error!", "Failed to load products", "error");
        }
    };

    // جلب الفئات الرئيسية
    const fetchMainCategories = async () => {
        try {
            const res = await axios.get(`${API_BASE}/main-categories`);
            setMainCategories(res.data.data || res.data);
        } catch (err) {
            console.error("Failed to load main categories");
        }
    };

    // جلب الفئات الفرعية
    const fetchSubCategories = async () => {
        try {
            const res = await axios.get(`${API_BASE}/sub-categories`);
            setSubCategories(res.data.data || res.data);
        } catch (err) {
            console.error("Failed to load sub categories");
        }
    };

    // تحديث الفئات الفرعية حسب الفئة الرئيسية
    const handleMainCategoryChange = (value) => {
        const selectedMainId = parseInt(value);
        setFormData({ ...formData, main_category_id: value, sub_category_id: "" });
        const filtered = subCategories.filter(
            (sub) => sub.main_category_id === selectedMainId
        );
        setFilteredSubCategories(filtered);
    };

    // حذف منتج
    const deleteProduct = async (id) => {
        const result = await MySwal.fire({
            title: "Delete this product?",
            text: "This action cannot be undone!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, delete!",
        });

        if (result.isConfirmed) {
            try {
                await axios.delete(`${API_BASE}/products/${id}`);
                setProducts(products.filter((p) => p.id !== id));
                MySwal.fire("Deleted!", "Product removed successfully.", "success");
            } catch (err) {
                MySwal.fire("Error!", "Failed to delete product.", "error");
            }
        }
    };

    // فتح المودال
    const openModal = (product = null) => {
        setEditingProduct(product);
        if (product) {
            setFormData({
                main_category_id: product.main_category_id || "",
                sub_category_id: product.sub_category_id || "",
                name_en: product.name_en || "",
                name_ar: product.name_ar || "",
                price: product.price || "",
                discount: product.discount || "",
                details_en: product.details_en || "",
                details_ar: product.details_ar || "",
                usage_en: product.usage_en || "",
                usage_ar: product.usage_ar || "",
                benefits_en: product.benefits_en || "",
                benefits_ar: product.benefits_ar || "",
                ingredients_en: product.ingredients_en || "",
                ingredients_ar: product.ingredients_ar || "",
                main_image: null,
                gallery_images: [],
            });
            const filtered = subCategories.filter(
                (sub) => sub.main_category_id === product.main_category_id
            );
            setFilteredSubCategories(filtered);
        } else {
            setFormData({
                main_category_id: "",
                sub_category_id: "",
                name_en: "",
                name_ar: "",
                price: "",
                discount: "",
                details_en: "",
                details_ar: "",
                usage_en: "",
                usage_ar: "",
                benefits_en: "",
                benefits_ar: "",
                ingredients_en: "",
                ingredients_ar: "",
                main_image: null,
                gallery_images: [],
            });
            setFilteredSubCategories([]);
        }
        setShowModal(true);
    };

    // رفع الصور
    const handleImageChange = (e, type) => {
        const files = Array.from(e.target.files);
        if (type === "main") {
            setFormData({ ...formData, main_image: files[0] || null });
        } else {
            setFormData({ ...formData, gallery_images: files });
        }
    };

    // حفظ المنتج
    const saveProduct = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append("main_category_id", formData.main_category_id);
        data.append("sub_category_id", formData.sub_category_id || "");
        data.append("name_en", formData.name_en);
        data.append("name_ar", formData.name_ar);
        data.append("price", formData.price);
        if (formData.discount) data.append("discount", formData.discount);
        if (formData.details_en) data.append("details_en", formData.details_en);
        if (formData.details_ar) data.append("details_ar", formData.details_ar);
        if (formData.usage_en) data.append("usage_en", formData.usage_en);
        if (formData.usage_ar) data.append("usage_ar", formData.usage_ar);
        if (formData.benefits_en) data.append("benefits_en", formData.benefits_en);
        if (formData.benefits_ar) data.append("benefits_ar", formData.benefits_ar);
        if (formData.ingredients_en) data.append("ingredients_en", formData.ingredients_en);
        if (formData.ingredients_ar) data.append("ingredients_ar", formData.ingredients_ar);
        if (formData.main_image) data.append("main_image", formData.main_image);
        formData.gallery_images.forEach((img) =>
            data.append("gallery_images[]", img)
        );

        // الحل السحري: لما نكون بنعدل → نضيف _method=PUT
        if (editingProduct) {
            data.append("_method", "PUT");
        }

        try {
            if (editingProduct) {
                await axios.post(`${API_BASE}/products/${editingProduct.id}`, data, {
                    headers: { "Content-Type": "multipart/form-data" },
                });
                MySwal.fire("Updated!", "Product updated successfully", "success");
            } else {
                await axios.post(`${API_BASE}/products`, data, {
                    headers: { "Content-Type": "multipart/form-data" },
                });
                MySwal.fire("Added!", "Product created successfully", "success");
            }
            setShowModal(false);
            fetchProducts();
        } catch (err) {
            MySwal.fire("Error!", err.response?.data?.message || "Something went wrong", "error");
        }
    };

    useEffect(() => {
        const loadAll = async () => {
            setLoading(true);
            await Promise.all([fetchProducts(), fetchMainCategories(), fetchSubCategories()]);
            setLoading(false);
        };
        loadAll();
    }, []);

    return (
        <section className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-12">
                    <h1 className="text-5xl font-extrabold text-gray-900 mb-4">Products Management</h1>
                    <button
                        onClick={() => openModal()}
                        className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-3"
                    >
                        <PlusIcon className="w-7 h-7" />
                        Add New Product
                    </button>
                </div>

                {loading ? (
                    <div className="text-center py-32">
                        <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-emerald-600"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 group"
                            >
                                <div className="relative">
                                    <img
                                        src={`https://api.dr-deemaproducts.com/storage/app/public/${product.main_image}`}
                                        alt={product.name_en}
                                        className="w-full h-64 object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                        <button onClick={() => openModal(product)} className="p-4 bg-white/90 hover:bg-white rounded-2xl">
                                            <PencilIcon className="w-7 h-7 text-emerald-600" />
                                        </button>
                                        <button onClick={() => deleteProduct(product.id)} className="p-4 bg-white/90 hover:bg-white rounded-2xl">
                                            <TrashIcon className="w-7 h-7 text-red-600" />
                                        </button>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-900">{product.name_en}</h3>
                                    <p className="text-gray-600 mt-1">{product.name_ar}</p>

                                    <div className="flex items-center gap-2 mt-3 text-sm text-gray-500">
                                        <TagIcon className="w-5 h-5" />
                                        <span>
                                            {product.mainCategory?.name_en || "Main"} → {product.subCategory?.name_en || "Sub"}
                                        </span>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between">
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <CurrencyDollarIcon className="w-6 h-6 text-emerald-600" />
                                                <span className="text-2xl font-bold text-gray-900">
                                                    {product.discount > 0 ? (
                                                        <>
                                                            <span className="line-through text-gray-400 text-lg">JD{product.price}</span>{" "}
                                                            JD{Math.round(product.price * (1 - product.discount / 100))}
                                                        </>
                                                    ) : (
                                                        `JD ${product.price}`
                                                    )}
                                                </span>
                                            </div>
                                            {product.discount > 0 && (
                                                <span className="text-sm text-red-600 font-bold">-{product.discount}% OFF</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Modal */}
                {showModal && (
                    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
                        <div className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full my-8 overflow-hidden">
                            <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-8 text-white">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-3xl font-bold">
                                        {editingProduct ? "Edit Product" : "Add New Product"}
                                    </h2>
                                    <button onClick={() => setShowModal(false)}>
                                        <XMarkIcon className="w-10 h-10 hover:opacity-80 transition" />
                                    </button>
                                </div>
                            </div>

                            <div className="p-8 max-h-[75vh] overflow-y-auto">
                                <form onSubmit={saveProduct} className="space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-lg font-semibold mb-2">Main Category</label>
                                            <select
                                                required
                                                value={formData.main_category_id}
                                                onChange={(e) => handleMainCategoryChange(e.target.value)}
                                                className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-200"
                                            >
                                                <option value="">Select Main Category</option>
                                                {mainCategories.map((cat) => (
                                                    <option key={cat.id} value={cat.id}>
                                                        {cat.name_en} ({cat.name_ar})
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-lg font-semibold mb-2">Sub Category</label>
                                            <select
                                                required
                                                value={formData.sub_category_id}
                                                onChange={(e) => setFormData({ ...formData, sub_category_id: e.target.value })}
                                                className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-200"
                                                disabled={!formData.main_category_id}
                                            >
                                                <option value="">Select Sub Category</option>
                                                {filteredSubCategories.map((sub) => (
                                                    <option key={sub.id} value={sub.id}>
                                                        {sub.name_en} ({sub.name_ar})
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <input type="text" placeholder="Name (English)" required value={formData.name_en}
                                            onChange={(e) => setFormData({ ...formData, name_en: e.target.value })}
                                            className="px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-200" />

                                        <input type="text" placeholder="Name (Arabic)" required value={formData.name_ar}
                                            onChange={(e) => setFormData({ ...formData, name_ar: e.target.value })}
                                            className="px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-200" />

                                        <input type="number" placeholder="Price" required step="0.01" value={formData.price}
                                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                            className="px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-200" />

                                        <input type="number" placeholder="Discount %" min="0" max="100" value={formData.discount}
                                            onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                                            className="px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-200" />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="flex items-center gap-2 text-lg font-semibold mb-2">
                                                <InformationCircleIcon className="w-6 h-6 text-blue-600" />
                                                Details (English)
                                            </label>
                                            <textarea rows="4" value={formData.details_en}
                                                onChange={(e) => setFormData({ ...formData, details_en: e.target.value })}
                                                className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200"></textarea>
                                        </div>
                                        <div>
                                            <label className="flex items-center gap-2 text-lg font-semibold mb-2">
                                                <InformationCircleIcon className="w-6 h-6 text-blue-600" />
                                                Details (Arabic)
                                            </label>
                                            <textarea rows="4" value={formData.details_ar}
                                                onChange={(e) => setFormData({ ...formData, details_ar: e.target.value })}
                                                className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200"></textarea>
                                        </div>

                                        <div>
                                            <label className="flex items-center gap-2 text-lg font-semibold mb-2">
                                                <LightBulbIcon className="w-6 h-6 text-yellow-600" />
                                                How to Use (English)
                                            </label>
                                            <textarea rows="4" value={formData.usage_en}
                                                onChange={(e) => setFormData({ ...formData, usage_en: e.target.value })}
                                                className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-yellow-200"></textarea>
                                        </div>
                                        <div>
                                            <label className="flex items-center gap-2 text-lg font-semibold mb-2">
                                                <LightBulbIcon className="w-6 h-6 text-yellow-600" />
                                                How to Use (Arabic)
                                            </label>
                                            <textarea rows="4" value={formData.usage_ar}
                                                onChange={(e) => setFormData({ ...formData, usage_ar: e.target.value })}
                                                className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-yellow-200"></textarea>
                                        </div>

                                        <div>
                                            <label className="flex items-center gap-2 text-lg font-semibold mb-2">
                                                <HeartIcon className="w-6 h-6 text-red-600" />
                                                Benefits (English)
                                            </label>
                                            <textarea rows="4" value={formData.benefits_en}
                                                onChange={(e) => setFormData({ ...formData, benefits_en: e.target.value })}
                                                className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-red-200"></textarea>
                                        </div>
                                        <div>
                                            <label className="flex items-center gap-2 text-lg font-semibold mb-2">
                                                <HeartIcon className="w-6 h-6 text-red-600" />
                                                Benefits (Arabic)
                                            </label>
                                            <textarea rows="4" value={formData.benefits_ar}
                                                onChange={(e) => setFormData({ ...formData, benefits_ar: e.target.value })}
                                                className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-red-200"></textarea>
                                        </div>

                                        <div>
                                            <label className="flex items-center gap-2 text-lg font-semibold mb-2">
                                                <BeakerIcon className="w-6 h-6 text-purple-600" />
                                                Ingredients (English)
                                            </label>
                                            <textarea rows="4" value={formData.ingredients_en}
                                                onChange={(e) => setFormData({ ...formData, ingredients_en: e.target.value })}
                                                className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-200"></textarea>
                                        </div>
                                        <div>
                                            <label className="flex items-center gap-2 text-lg font-semibold mb-2">
                                                <BeakerIcon className="w-6 h-6 text-purple-600" />
                                                Ingredients (Arabic)
                                            </label>
                                            <textarea rows="4" value={formData.ingredients_ar}
                                                onChange={(e) => setFormData({ ...formData, ingredients_ar: e.target.value })}
                                                className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-200"></textarea>
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-lg font-semibold mb-2">
                                                Main Image {editingProduct && "(Leave empty to keep current)"}
                                            </label>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => handleImageChange(e, "main")}
                                                className="block w-full text-sm text-gray-900 border border-gray-300 rounded-xl cursor-pointer bg-gray-50"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-lg font-semibold mb-2">
                                                Gallery Images (Multiple)
                                            </label>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                multiple
                                                onChange={(e) => handleImageChange(e, "gallery")}
                                                className="block w-full text-sm text-gray-900 border border-gray-300 rounded-xl cursor-pointer bg-gray-50"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex justify-end gap-4 mt-10">
                                        <button
                                            type="button"
                                            onClick={() => setShowModal(false)}
                                            className="px-8 py-4 bg-gray-100 hover:bg-gray-200 rounded-xl font-bold transition"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition"
                                        >
                                            {editingProduct ? "Update Product" : "Add Product"}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}