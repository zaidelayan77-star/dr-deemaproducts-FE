import { useState, useEffect } from 'react';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Swal from 'sweetalert2';

export default function Cart() {
    const { t, i18n } = useTranslation();
    const isArabic = i18n.language === "ar";

    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");
        setCartItems(cart);
    }, []);

    const updateQuantity = (id, change) => {
        const updated = cartItems.map(item =>
            item.id === id
                ? { ...item, quantity: Math.max(1, item.quantity + change) }
                : item
        );
        setCartItems(updated);
        localStorage.setItem("cart", JSON.stringify(updated));
    };

    const removeItem = (id) => {
        const updated = cartItems.filter(item => item.id !== id);
        setCartItems(updated);
        localStorage.setItem("cart", JSON.stringify(updated));

        Swal.fire({
            icon: "success",
            title: t("cart.removed"),
            text: t("cart.item_removed"),
            timer: 1500,
            toast: true,
            position: "top-end",
            showConfirmButton: false
        });
    };

    const subtotal = cartItems.reduce((sum, item) => sum + (item.finalPrice || item.price) * item.quantity, 0);
    const shipping = subtotal > 0 ? 10.00 : 0;
    const total = subtotal;

    if (cartItems.length === 0) {
        return (
            <section className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="text-9xl mb-8">Empty Cart</div>
                    <h2 className="text-4xl font-bold text-gray-700 mb-4">{t("cart.empty_title")}</h2>
                    <p className="text-xl text-gray-600 mb-8">{t("cart.empty_desc")}</p>
                    <Link
                        to="/products"
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-[#723966] to-[#975595] text-white px-10 py-5 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
                    >
                        {t("cart.continue_shopping")}
                        <ArrowRight size={24} />
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <section className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold mb-2" style={{ color: '#975595' }}>
                        {t("cart.title")}
                    </h1>
                    <p className="text-gray-600">
                        {t("cart.itemsCount", { count: cartItems.reduce((a, i) => a + i.quantity, 0) })}
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        {cartItems.map(item => (
                            <div key={item.id} className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                                <div className="flex gap-6 flex-wrap items-center">
                                    <img
                                        src={item.image}
                                        alt={isArabic ? item.name_ar : item.name_en}
                                        className="w-28 h-28 rounded-2xl object-cover"
                                    />
                                    <div className="flex-1">
                                        <p className="text-sm text-gray-500 mb-1">{item.category}</p>
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                                            {isArabic ? item.name_ar : item.name_en}
                                        </h3>
                                        <div className="flex items-center gap-3">
                                            {item.discount > 0 && (
                                                <>
                                                    <span className="text-lg text-gray-500 line-through">JD{item.price.toFixed(2)}</span>
                                                    <span className="text-2xl font-bold text-[#723966]">JD{(item.finalPrice || item.price).toFixed(2)}</span>
                                                    <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full">-{item.discount}%</span>
                                                </>
                                            )}
                                            {!item.discount > 0 && (
                                                <span className="text-2xl font-bold text-[#723966]">JD{item.price.toFixed(2)}</span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={() => updateQuantity(item.id, -1)}
                                            className="w-11 h-11 rounded-full bg-[#975595] text-white hover:bg-[#723966] flex items-center justify-center transition"
                                        >
                                            <Minus size={20} />
                                        </button>
                                        <span className="text-xl font-bold w-12 text-center">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, 1)}
                                            className="w-11 h-11 rounded-full bg-[#975595] text-white hover:bg-[#723966] flex items-center justify-center transition"
                                        >
                                            <Plus size={20} />
                                        </button>
                                    </div>

                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="text-gray-400 hover:text-red-600 transition"
                                    >
                                        <Trash2 size={24} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-3xl p-8 shadow-xl sticky top-6">
                            <h2 className="text-2xl font-bold mb-6" style={{ color: '#602B4F' }}>
                                {t("cart.summary")}
                            </h2>
                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between">
                                    <span>{t("cart.subtotal")}</span>
                                    <span className="font-semibold">JD{subtotal.toFixed(2)}</span>
                                </div>
                                <div className="border-t-2 border-dashed pt-4">
                                    <div className="flex justify-between text-xl font-bold">
                                        <span>{t("cart.total")}</span>
                                        <span style={{ color: '#975595' }}>${total.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>

                            <Link
                                to="/check-out"
                                className="w-full bg-gradient-to-r from-[#602B4F] to-[#975595] text-white py-5 rounded-full font-bold text-xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3"
                            >
                                {t("cart.checkout")}
                                <ArrowRight size={28} />
                            </Link>

                            <Link
                                to="/products"
                                className="w-full block text-center mt-4 text-[#975595] font-semibold py-4 border-2 border-[#975595] rounded-full hover:bg-[#975595] hover:text-white transition"
                            >
                                {t("cart.continueShopping")}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}