import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, ShoppingCart } from "lucide-react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";

const API_BASE = "https://api.dr-deemaproducts.com/api";
const IMG_BASE = "https://api.dr-deemaproducts.com/storage/app/public/";

export default function ProductByCategory() {
    const { id } = useParams(); // main_category_id
    const { t, i18n } = useTranslation();
    const isArabic = i18n.language === "ar";

    const [products, setProducts] = useState([]);
    const [mainCategoryName, setMainCategoryName] = useState("");
    const [loading, setLoading] = useState(true);
    const [sortBy, setSortBy] = useState("featured");

    useEffect(() => {
        const fetchProducts = async () => {
            if (!id) return;

            setLoading(true);
            try {
                // جلب كل المنتجات (لأن الـ parameter مش شغال في الـ backend)
                const res = await axios.get(`${API_BASE}/products`);
                let fetchedProducts = res.data || [];

                // فلترة يدوية بناءً على الـ id
                fetchedProducts = fetchedProducts.filter(p => p.main_category_id === parseInt(id));

                if (fetchedProducts.length > 0) {
                    const processedProducts = fetchedProducts.map(p => ({
                        ...p,
                        price: parseFloat(p.price) || 0,
                        discount: parseFloat(p.discount) || 0,
                    }));

                    // اسم التصنيف مع تنظيف قوي
                    let mainName = t("Products");
                    const mainCat = fetchedProducts[0].main_category;
                    if (mainCat) {
                        let rawName = isArabic ? mainCat.name_ar || mainCat.name_en : mainCat.name_en || mainCat.name_ar;
                        mainName = rawName 
                            ? rawName.replace(/\u00A0/g, ' ').replace(/\s+/g, ' ').trim()
                            : t("Products");
                    }

                    setMainCategoryName(mainName);
                    setProducts(sortProducts(processedProducts, sortBy));
                } else {
                    setProducts([]);
                    setMainCategoryName(t("No Products"));
                }
            } catch (err) {
                console.error("Error:", err);
                setProducts([]);
                setMainCategoryName(t("Products"));
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [id, sortBy]);

    const sortProducts = (items, type) => {
        return [...items].sort((a, b) => {
            const priceA = a.price * (1 - a.discount / 100);
            const priceB = b.price * (1 - b.discount / 100);

            switch (type) {
                case "price-low": return priceA - priceB;
                case "price-high": return priceB - priceA;
                case "newest": return new Date(b.created_at) - new Date(a.created_at);
                default: return 0;
            }
        });
    };

    const addToCart = (product) => {
        // ... (نفس الدالة السابقة بدون تغيير)
        const finalPrice = product.discount > 0
            ? (product.price * (1 - product.discount / 100)).toFixed(2)
            : product.price;

        const cart = JSON.parse(localStorage.getItem("cart") || "[]");
        const existing = cart.find(item => item.id === product.id);

        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name_ar: product.name_ar,
                name_en: product.name_en,
                price: product.price,
                finalPrice: parseFloat(finalPrice),
                discount: product.discount,
                quantity: 1,
                image: IMG_BASE + product.main_image,
                category: isArabic
                    ? product.main_category?.name_ar?.trim()
                    : product.main_category?.name_en?.trim(),
            });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        Swal.fire({
            icon: "success",
            title: t("added_to_cart"),
            text: isArabic ? product.name_ar : product.name_en,
            timer: 1500,
            toast: true,
            position: "top-end",
            showConfirmButton: false,
        });
    };

    // باقي الـ return نفس السابق (Hero + Grid + etc.)

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#723966]"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50">
            <div className="relative h-96 flex items-center justify-center text-center bg-gradient-to-br from-[#602B4F] to-[#975595] text-white">
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative z-10 px-6">
                    <h1 className="text-5xl md:text-7xl font-bold mb-4">
                        {mainCategoryName}
                    </h1>
                    <p className="text-2xl opacity-90">
                        {products.length} {isArabic ? "منتج" : "Products"}
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="flex justify-end mb-8">
                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-6 py-3 bg-white border border-gray-300 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-[#723966]">
                        <option value="featured">{t("featured")}</option>
                        <option value="price-low">{t("price_low_to_high")}</option>
                        <option value="price-high">{t("price_high_to_low")}</option>
                        <option value="newest">{t("newest")}</option>
                    </select>
                </div>

                {products.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-3xl text-gray-500">
                            {isArabic ? "لا توجد منتجات في هذا التصنيف حالياً" : "No products in this category yet"}
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {products.map(product => {
                            const finalPrice = (product.price * (1 - product.discount / 100)).toFixed(2);
                            const displayCategory = isArabic
                                ? product.main_category?.name_ar?.replace(/\u00A0/g, ' ').trim()
                                : product.main_category?.name_en?.trim();

                            return (
                                <Link key={product.id} to={`/products-details/${product.id}`} className="group block">
                                    <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                                        <div className="relative aspect-square bg-gray-100 overflow-hidden">
                                            <img src={`${IMG_BASE}${product.main_image}`} alt={isArabic ? product.name_ar : product.name_en} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                            {product.discount > 0 && (
                                                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full font-bold text-sm">
                                                    -{product.discount}%
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-6">
                                            <p className="text-sm font-medium text-[#723966] mb-2">{displayCategory}</p>
                                            <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-[#723966] transition">
                                                {isArabic ? product.name_ar : product.name_en}
                                            </h3>
                                            <div className="flex items-center gap-2 mb-4">
                                                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
                                                <span className="text-sm text-gray-500">(326)</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    {product.discount > 0 ? (
                                                        <div className="flex items-center gap-3">
                                                            <span className="text-lg line-through text-gray-400">JD {product.price.toFixed(2)}</span>
                                                            <span className="text-2xl font-bold text-[#723966]">JD {finalPrice}</span>
                                                        </div>
                                                    ) : (
                                                        <span className="text-2xl font-bold text-[#723966]">JD {product.price.toFixed(2)}</span>
                                                    )}
                                                </div>
                                                <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToCart(product); }} className="bg-gradient-to-r from-[#723966] to-[#975595] text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all">
                                                    <ShoppingCart size={22} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}