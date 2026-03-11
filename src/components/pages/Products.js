import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Star, Package } from "lucide-react";
import axios from "axios";
import { useTranslation } from "react-i18next";

const API_BASE = "https://api.dr-deemaproducts.com/api";
const IMG_BASE = "https://api.dr-deemaproducts.com/storage/app/public/";

export default function Products() {
    const { t, i18n } = useTranslation();
    const isArabic = i18n.language === "ar";

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get(`${API_BASE}/products`);
                setProducts(res.data || []);
            } catch (err) {
                console.error("Failed to load products:", err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const getFinalPrice = (price, discount) => {
        if (discount > 0) {
            return (price * (1 - discount / 100)).toFixed(2);
        }
        return price.toString();
    };

    return (
        <>
            {/* Hero Section */}
            <section className="relative py-24 px-4 text-center text-white bg-[linear-gradient(to_bottom,#602B4F,#975595,#d4a574)] overflow-hidden">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                        {t("discover_natural_beauty") || "Discover Natural Beauty"}
                    </h1>
                    <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
                        {t("explore_premium_collection") || "Explore our collection of premium, natural beauty products crafted with care"}
                    </p>
                </div>
            </section>

            {/* Products Grid */}
            <section className="min-h-screen bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 py-12">
                    <div className="mb-10 text-center">
                        <p className="text-gray-600 text-lg">
                            {loading ? "Loading products..." : t("showing_products", { count: products.length })}
                        </p>
                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="bg-white rounded-2xl shadow-sm animate-pulse">
                                    <div className="aspect-square bg-gray-200 rounded-t-2xl"></div>
                                    <div className="p-6 space-y-3">
                                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                        <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : error ? (
                        <div className="text-center py-20">
                            <Package className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                            <p className="text-xl text-gray-600">Failed to load products. Please try again later.</p>
                        </div>
                    ) : products.length === 0 ? (
                        <div className="text-center py-20">
                            <Package className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                            <p className="text-xl text-gray-600">No products available yet.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {products.map((product) => {
                                const finalPrice = getFinalPrice(product.price, product.discount);

                                return (
                                    <Link
                                        key={product.id}
                                        to={`/products-details/${product.id}`}
                                        className="block group"
                                    >
                                        <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                                            <div className="relative aspect-square overflow-hidden bg-gray-100">
                                                <img
                                                    src={`${IMG_BASE}${product.main_image}`}
                                                    alt={isArabic ? product.name_ar : product.name_en}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                />
                                                {product.discount > 0 && (
                                                    <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                                                        -{product.discount}%
                                                    </div>
                                                )}
                                            </div>

                                            <div className="p-6">
                                                <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
                                                    {isArabic
                                                        ? product.sub_category?.name_ar || product.main_category?.name_ar
                                                        : product.sub_category?.name_en || product.main_category?.name_en}
                                                </p>

                                                <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">
                                                    {isArabic ? product.name_ar : product.name_en}
                                                </h3>

                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        {product.discount > 0 ? (
                                                            <div className="flex items-center gap-3">
                                                                <span className="text-lg line-through text-gray-400">
                                                                    JD {product.price}
                                                                </span>
                                                                <span className="text-2xl font-bold text-[#602b4f]">
                                                                    JD {finalPrice}
                                                                </span>
                                                            </div>
                                                        ) : (
                                                            <span className="text-2xl font-bold text-[#602b4f]">
                                                                JD {product.price}
                                                            </span>
                                                        )}
                                                    </div>

                                                    <div className="flex items-center gap-1">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star
                                                                key={i}
                                                                className="w-5 h-5 fill-amber-400 text-amber-400"
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}

                    {/* Pagination (اختياري) */}
                    {!loading && products.length > 0 && (
                        <div className="flex justify-center items-center gap-3 mt-16">
                            {[1, 2, 3].map(page => (
                                <button
                                    key={page}
                                    className={`w-12 h-12 rounded-full font-medium transition-all ${page === 1
                                        ? "bg-[#602b4f] text-white"
                                        : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
                                        }`}
                                >
                                    {page}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}