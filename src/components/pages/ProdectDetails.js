import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Minus, Plus, ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";

const API_BASE = "https://api.dr-deemaproducts.com/api";
const STORAGE_URL = "https://api.dr-deemaproducts.com/storage/app/public/";

export default function ProductDetails() {
    const { id } = useParams();
    const { t, i18n } = useTranslation();
    const isArabic = i18n.language === "ar";

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState("description");
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`${API_BASE}/products/${id}`);

                // الـ API بيرسل المنتج داخل data.data
                if (res.data.status && res.data.data) {
                    setProduct(res.data.data);
                } else {
                    throw new Error("Invalid response structure");
                }
            } catch (err) {
                console.error("Error fetching product:", err);
                Swal.fire({
                    icon: "error",
                    title: "خطأ",
                    text: "فشل تحميل تفاصيل المنتج",
                });
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#723966]"></div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-2xl text-gray-600">Product not found</p>
            </div>
        );
    }

    // تحويل الأسعار من string إلى number
    const price = parseFloat(product.price) || 0;
    const discount = parseFloat(product.discount) || 0;

    // حساب السعر بعد الخصم
    const finalPrice = discount > 0 ? (price * (1 - discount / 100)) : price;

    // الصور
    const allImages = [
        product.main_image,
        ...(product.gallery_images || []).map(img => typeof img === "string" ? img : img.path || "")
    ].filter(Boolean);

    const decreaseQuantity = () => quantity > 1 && setQuantity(q => q - 1);
    const increaseQuantity = () => setQuantity(q => q + 1);

    const changeImage = (direction) => {
        if (direction === "prev") {
            setCurrentImageIndex(i => i === 0 ? allImages.length - 1 : i - 1);
        } else {
            setCurrentImageIndex(i => i === allImages.length - 1 ? 0 : i + 1);
        }
    };

    const addToCart = () => {
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                id: product.id,
                name_ar: product.name_ar || "اسم غير متوفر",
                name_en: product.name_en || "Name not available",
                price: parseFloat(product.price) || 0,
                finalPrice: discount > 0 ? (parseFloat(product.price) * (1 - discount / 100)) : parseFloat(product.price),
                discount: parseFloat(product.discount) || 0,
                quantity: quantity,
                image: STORAGE_URL + product.main_image,
                category: isArabic
                    ? product.sub_category?.name_ar || product.main_category?.name_ar || "غير مصنف"
                    : product.sub_category?.name_en || product.main_category?.name_en || "Uncategorized",
            });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        Swal.fire({
            icon: "success",
            title: t("added_to_cart"),
            text: `${quantity} × ${isArabic ? product.name_ar : product.name_en}`,
            timer: 2000,
            toast: true,
            position: "top-end",
            showConfirmButton: false,
        });
        setQuantity(1);
    };

    return (
        <div className={`min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 ${isArabic ? "font-arabic" : ""}`}>
            <div className="max-w-7xl mx-auto px-4 py-12">
                <Link to="/products" className="inline-flex items-center gap-2 text-[#723966] hover:underline mb-8">
                    <ChevronLeft size={20} />
                    {t("back_to_products")}
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
                    {/* Images Gallery */}
                    <div className="relative">
                        <div className="bg-white rounded-3xl overflow-hidden shadow-xl aspect-square">
                            <img
                                src={`${STORAGE_URL}${allImages[currentImageIndex]}`}
                                alt={isArabic ? product.name_ar : product.name_en}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {allImages.length > 1 && (
                            <>
                                <button onClick={() => changeImage("prev")} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg">
                                    {isArabic ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}
                                </button>
                                <button onClick={() => changeImage("next")} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg">
                                    {isArabic ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
                                </button>
                            </>
                        )}

                        {allImages.length > 1 && (
                            <div className="flex gap-3 mt-6 justify-center flex-wrap">
                                {allImages.map((img, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setCurrentImageIndex(i)}
                                        className={`w-20 h-20 rounded-xl overflow-hidden border-4 transition-all ${i === currentImageIndex ? "border-[#723966]" : "border-transparent"}`}
                                    >
                                        <img src={`${STORAGE_URL}${img}`} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col">
                        <div className="inline-block self-start bg-[#723966] text-white text-xs font-semibold px-4 py-2 rounded-full mb-4">
                            {isArabic
                                ? product.sub_category?.name_ar || product.main_category?.name_ar || "غير مصنف"
                                : product.sub_category?.name_en || product.main_category?.name_en || "Uncategorized"}
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold text-[#602b4f] mb-6 leading-tight">
                            {isArabic ? product.name_ar : product.name_en}
                        </h1>

                        <div className="flex items-center gap-3 mb-6">
                            <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                                ))}
                            </div>
                            <span className="text-sm text-gray-600">4.8 (326 {t("reviews")})</span>
                        </div>

                        {/* Price */}
                        <div className="mb-8">
                            {discount > 0 ? (
                                <div className="flex items-center gap-4 flex-wrap">
                                    <span className="text-2xl text-gray-500 line-through">JD{price.toFixed(2)}</span>
                                    <span className="text-4xl font-bold text-[#723966]">JD{finalPrice.toFixed(2)}</span>
                                    <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                                        -{discount}%
                                    </span>
                                </div>
                            ) : (
                                <span className="text-4xl font-bold text-[#723966]">JD{price.toFixed(2)}</span>
                            )}
                        </div>

                        {/* Description */}
                        <p className="text-gray-700 leading-relaxed mb-8 text-lg">
                            {isArabic ? product.details_ar || product.details_en : product.details_en || product.details_ar}
                        </p>

                        {/* Quantity */}
                        <div className="flex items-center gap-6 mb-10">
                            <span className="text-lg font-medium text-gray-800">{t("quantity")}:</span>
                            <div className="flex items-center gap-4 bg-white rounded-full shadow-md px-6 py-3">
                                <button onClick={decreaseQuantity} className="text-[#723966] hover:bg-gray-100 rounded-full p-2">
                                    <Minus size={20} />
                                </button>
                                <span className="text-xl font-bold w-12 text-center">{quantity}</span>
                                <button onClick={increaseQuantity} className="text-[#723966] hover:bg-gray-100 rounded-full p-2">
                                    <Plus size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Add to Cart Button */}
                        <button
                            onClick={addToCart}
                            className="w-full bg-gradient-to-r from-[#723966] to-[#602b4f] text-white py-5 rounded-full font-bold text-xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3"
                        >
                            <ShoppingCart size={28} />
                            {t("add_to_cart")}
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="bg-white rounded-3xl shadow-xl p-10">
                    <div className="flex flex-wrap gap-8 border-b-2 border-gray-200 mb-10">
                        {[
                            { key: "description", label: t("description") },
                            { key: "how_to_use", label: t("how_to_use") },
                            { key: "benefits", label: t("benefits") },
                            { key: "ingredients", label: t("ingredients") },
                        ].map(tab => (
                            <button
                                key={tab.key}
                                onClick={() => setActiveTab(tab.key)}
                                className={`pb-4 px-2 text-lg font-semibold transition-all relative ${activeTab === tab.key
                                    ? "text-[#723966] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-1 after:bg-[#723966] after:rounded-t"
                                    : "text-gray-500 hover:text-gray-700"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className="prose max-w-none text-gray-700 leading-relaxed text-lg">
                        {activeTab === "description" && (
                            <div dir={isArabic ? "rtl" : "ltr"}>
                                {isArabic ? product.details_ar || "لا يوجد وصف بالعربية" : product.details_en || "No description available"}
                            </div>
                        )}
                        {activeTab === "how_to_use" && (
                            <div dir={isArabic ? "rtl" : "ltr"}>
                                {isArabic ? product.usage_ar || "لا توجد تعليمات استخدام" : product.usage_en || "No usage instructions"}
                            </div>
                        )}
                        {activeTab === "benefits" && (
                            <ul className="space-y-3">
                                {(isArabic ? product.benefits_ar : product.benefits_en || "")
                                    .split("\n")
                                    .filter(b => b.trim())
                                    .map((benefit, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <span className="text-[#723966] mt-1">•</span>
                                            <span>{benefit.trim()}</span>
                                        </li>
                                    ))}
                            </ul>
                        )}
                        {activeTab === "ingredients" && (
                            <div dir={isArabic ? "rtl" : "ltr"}>
                                {isArabic ? product.ingredients_ar || "لا توجد مكونات" : product.ingredients_en || "No ingredients listed"}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}