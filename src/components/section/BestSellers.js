import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, Sparkles, Percent, ShoppingCart } from "lucide-react";
import axios from "axios";
import Swal from "sweetalert2";
import { useTranslation } from "react-i18next";

const API_BASE = "https://api.dr-deemaproducts.com/api";
const IMG_BASE = "https://api.dr-deemaproducts.com/storage/app/public/";

export default function BestSellers() {
    const { t, i18n } = useTranslation();
    const isArabic = i18n.language === "ar";

    const [bestSellers, setBestSellers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBestSellers = async () => {
            try {
                const res = await axios.get(`${API_BASE}/products`);
                const allProducts = res.data || [];

                // استثناء المنتجات التي main_category_id = 9
                const filteredProducts = allProducts.filter(
                    (product) => product.main_category_id !== 9
                );

                // ترتيب حسب الخصم تنازليًا ثم أخذ أول 8 فقط
                const topProducts = filteredProducts
                    .sort((a, b) => (b.discount || 0) - (a.discount || 0))
                    .slice(0, 8);

                setBestSellers(topProducts);
            } catch (err) {
                console.error("Failed to load best sellers:", err);
                setBestSellers([]);
            } finally {
                setLoading(false);
            }
        };

        fetchBestSellers();
    }, []);

    const addToCart = (product) => {
        const finalPrice = product.discount > 0
            ? (product.price * (1 - product.discount / 100)).toFixed(2)
            : product.price;

        const cart = JSON.parse(localStorage.getItem("cart") || "[]");

        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: isArabic ? product.name_ar : product.name_en,
                name_ar: product.name_ar,
                name_en: product.name_en,
                price: parseFloat(product.price),
                finalPrice: parseFloat(finalPrice),
                discount: product.discount || 0,
                quantity: 1,
                image: IMG_BASE + product.main_image,
                details_ar: product.details_ar,
                details_en: product.details_en,
                category: isArabic
                    ? product.sub_category?.name_ar || product.main_category?.name_ar
                    : product.sub_category?.name_en || product.main_category?.name_en,
                inStock: product.stock > 0,
                stock: product.stock || 999,
            });
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        Swal.fire({
            icon: "success",
            title: t("added_to_cart"),
            text: `${isArabic ? product.name_ar : product.name_en}`,
            timer: 1800,
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            background: "#723966",
            color: "#fff",
        });
    };

    const StarRating = ({ rating = 5 }) => (
        <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-4 h-4 ${i < rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300 fill-gray-300'}`} viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
            ))}
        </div>
    );

    if (loading) {
        return (
            <section className="py-20 px-4 bg-gradient-to-b from-pink-50 via-purple-50 to-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="h-8 bg-gray-200 rounded-full w-48 mx-auto mb-4"></div>
                        <div className="h-12 bg-gray-200 rounded-full w-80 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="bg-white rounded-3xl shadow-lg animate-pulse">
                                <div className="h-64 bg-gray-200 rounded-t-3xl"></div>
                                <div className="p-6 space-y-4">
                                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                    <div className="h-6 bg-gray-200 rounded w-full"></div>
                                    <div className="h-10 bg-gray-200 rounded-full"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-20 px-4 bg-gradient-to-b from-pink-50 via-purple-50 to-white">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 bg-pink-100 px-5 py-2 rounded-full mb-4">
                        <Sparkles className="w-5 h-5 text-[#975595]" />
                        <span className="text-sm font-semibold text-[#975595]">
                            {t("customer_favorites") || "Customer Favorites"}
                        </span>
                    </div>
                    <h2 className="text-5xl font-bold text-[#975595] mb-4">
                        {t("best_sellers") || "Best Sellers"}
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        {t("most_loved_products") || "Our most loved products — flying off the shelves!"}
                    </p>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {bestSellers.map((product) => {
                        const finalPrice = product.discount > 0
                            ? (product.price * (1 - product.discount / 100)).toFixed(2)
                            : product.price;

                        return (
                            <div
                                key={product.id}
                                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 relative"
                            >

                                {/* Discount Badge */}
                                {product.discount > 0 && (
                                    <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-red-500 to-pink-600 text-white px-4 py-2 rounded-full font-bold text-sm flex items-center gap-1 shadow-lg">
                                        <Percent className="w-4 h-4" />
                                        {product.discount}JD OFF
                                    </div>
                                )}

                                {/* Bestseller Badge */}
                                {product.discount >= 40 && (
                                    <div className="absolute top-4 right-4 z-10 bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-bold shadow">
                                        BESTSELLER
                                    </div>
                                )}

                                {/* Image */}
                                <Link to={`/products-details/${product.id}`} className="block">
                                    <div className="relative h-64 overflow-hidden bg-gray-50">
                                        <img
                                            src={`${IMG_BASE}${product.main_image}`}
                                            alt={isArabic ? product.name_ar : product.name_en}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <button className="absolute top-4 right-4 w-11 h-11 bg-white/90 backdrop-blur rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-pink-100">
                                            <Heart className="w-5 h-5 text-gray-700 group-hover:text-pink-600 transition-colors" />
                                        </button>
                                    </div>
                                </Link>

                                {/* Info */}
                                <div className="p-6">
                                    <p className="text-xs font-bold text-[#975595] tracking-wider mb-1">
                                        {isArabic
                                            ? product.sub_category?.name_ar || product.main_category?.name_ar
                                            : product.sub_category?.name_en || product.main_category?.name_en}
                                    </p>
                                    <Link to={`/product/${product.id}`}>
                                        <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 hover:text-[#975595] transition-colors">
                                            {isArabic ? product.name_ar : product.name_en}
                                        </h3>
                                    </Link>

                                    {/* Price */}
                                    <div className="flex items-center justify-between mb-4">
                                        <div>
                                            {product.discount > 0 ? (
                                                <>
                                                    <span className="text-2xl font-bold text-[#975595]">JD{finalPrice}</span>
                                                    <span className="text-sm text-gray-400 line-through ml-2">JD{product.price}</span>
                                                </>
                                            ) : (
                                                <span className="text-2xl font-bold text-[#975595]">JD{product.price}</span>
                                            )}
                                        </div>
                                        <StarRating rating={5} />
                                    </div>

                                    {/* Add to Cart */}
                                    <button
                                        onClick={() => addToCart(product)}
                                        className="w-full text-white py-3.5 rounded-full font-semibold hover:shadow-xl transform hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
                                        style={{
                                            background: "linear-gradient(135deg, rgb(96, 43, 79), rgb(151, 85, 149))",
                                        }}
                                    >
                                        <ShoppingCart className="w-5 h-5" />
                                        {t("add_to_cart") || "Add to Cart"}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* View All */}
                <div className="text-center mt-16">
                    <Link
                        to="/products"
                        className="inline-flex items-center gap-3 bg-white text-[#975595] px-10 py-5 rounded-full font-bold text-lg border-2 border-[#975595] hover:bg-[#975595] hover:text-white transition-all duration-300 shadow-xl hover:shadow-2xl"
                    >
                        {t("view_all_products") || "View All Products"}
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}