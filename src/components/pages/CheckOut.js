import React, { useState, useEffect } from 'react';
import { Package, Check, Loader2, AlertCircle } from 'lucide-react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useTranslation } from 'react-i18next';

// قائمة محافظات الأردن
const jordanGovernorates = [
    { name: "Amman", ar: "عمان", shipping: 2.0 },
    { name: "Zarqa", ar: "الزرقاء", shipping: 2.0 },
    { name: "Irbid", ar: "إربد", shipping: 2.0 },
    { name: "Balqa", ar: "البلقاء", shipping: 2.5 },
    { name: "Mafraq", ar: "المفرق", shipping: 2.5 },
    { name: "Jerash", ar: "جرش", shipping: 2.0 },
    { name: "Ajloun", ar: "عجلون", shipping: 2.0 },
    { name: "Madaba", ar: "مادبا", shipping: 3.0 },
    { name: "Karak", ar: "الكرك", shipping: 3.0 },
    { name: "Tafilah", ar: "الطفيلة", shipping: 3.0 },
    { name: "Ma'an", ar: "معان", shipping: 3.0 },
    { name: "Aqaba", ar: "العقبة", shipping: 3.0 }
];

export default function Checkout() {
    const { t, i18n } = useTranslation();
    const isArabic = i18n.language === 'ar';

    const [step, setStep] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState('cash');
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [cartItems, setCartItems] = useState([]);
    const [selectedGovernorate, setSelectedGovernorate] = useState("");

    const [formData, setFormData] = useState({
        email: '',
        phone: '',
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        notes: ''
    });

    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
        setCartItems(savedCart);
    }, []);

    // حساب الشحن حسب المحافظة
    const getShippingCost = () => {
        if (!selectedGovernorate) return 3.0;
        const gov = jordanGovernorates.find(g => g.name === selectedGovernorate);
        return gov ? gov.shipping : 3.0;
    };

    const subtotal = cartItems.reduce((acc, item) => {
        const price = item.finalPrice || item.price;
        return acc + (price * item.quantity);
    }, 0);

    const shipping = getShippingCost();
    const total = subtotal + shipping;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleGovernorateChange = (e) => {
        const value = e.target.value;
        setSelectedGovernorate(value);
        setFormData(prev => ({ ...prev, city: value }));
        if (errors.city) setErrors(prev => ({ ...prev, city: '' }));
    };

    const validateStep1 = () => {
        const newErrors = {};
        const req = t("checkout.errors.required");

        if (!formData.email.trim()) newErrors.email = req;
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = t("checkout.errors.invalidEmail");

        if (!formData.phone.trim()) newErrors.phone = req;
        if (!formData.firstName.trim()) newErrors.firstName = req;
        if (!formData.lastName.trim()) newErrors.lastName = req;
        if (!formData.address.trim()) newErrors.address = req;
        if (!selectedGovernorate) newErrors.city = req;

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const goToPayment = () => {
        if (validateStep1()) setStep(2);
    };

    const placeOrder = async () => {
        if (isLoading) return;
        setIsLoading(true);

        const orderData = {
            email: formData.email,
            phone: formData.phone,
            firstName: formData.firstName,
            lastName: formData.lastName,
            address: formData.address,
            city: selectedGovernorate,
            payment_method: paymentMethod,
            notes: formData.notes || null,
            items: cartItems.map(item => ({
                product_id: item.id,
                name: isArabic ? item.name_ar : item.name_en,
                quantity: item.quantity,
                price: item.finalPrice || item.price
            }))
        };

        try {
            const response = await axios.post(
                'https://api.dr-deemaproducts.com/api/orders',
                orderData
            );

            if (response.status === 201 || response.status === 200) {
                localStorage.removeItem("cart");

                let successMessage = `
        <p><strong>${t("checkout.success.orderNumber")}:</strong> #${response.data.order_number || response.data.id || 'TEMP' + Date.now()}</p>
        <p><strong>${t("checkout.success.total")}:</strong> JD ${total.toFixed(2)}</p>
        <p class="mt-4 text-green-600 font-bold">${t("checkout.success.thanks")}</p>
    `;

                if (paymentMethod === 'click') {
                    successMessage += `
            <div class="mt-6 p-4 bg-purple-50 border border-purple-200 rounded-xl">
                <p class="font-medium text-purple-900">الدفع عبر كليك</p>
                <p class="text-sm text-purple-700 mt-1">
                    سوف يتم التواصل معك من قبل إدارة تطبيق دكتوره ديما الزعبي بخصوص الدفع.
                </p>
                <p class="text-sm text-purple-700 mt-2">
                    يرجى إرسال صورة الوصل إلى الرقم: <strong>0798535477</strong>
                </p>
            </div>
        `;
                }

                Swal.fire({
                    icon: 'success',
                    title: t("checkout.success.title"),
                    html: successMessage,
                    confirmButtonText: t("checkout.success.continueShopping"),
                    confirmButtonColor: '#723966',
                    allowOutsideClick: false
                }).then(() => {
                    window.location.href = "/";
                });
            }

        } catch (error) {
            console.error('Order Error:', error);
            Swal.fire({
                icon: 'error',
                title: t("checkout.error.title"),
                text: error.response?.data?.message || t("checkout.error.generic"),
                confirmButtonColor: '#e11d48'
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100">
            <div className="max-w-6xl mx-auto px-4 py-10">

                <div className="text-center mb-12">
                    <h1 className="text-4xl font-light text-gray-800 mb-2">{t("checkout.title")}</h1>
                </div>

                {/* Progress Steps */}
                <div className="flex justify-center items-center gap-20 mb-16">
                    <div className="flex items-center gap-4">
                        <div className={`w-11 h-11 rounded-full flex items-center justify-center text-sm font-medium transition-all
              ${step >= 1 ? 'bg-[#723966] text-white ring-4 ring-purple-100' : 'bg-gray-200 text-gray-400'}`}>
                            {step > 1 ? <Check className="w-5 h-5" /> : '1'}
                        </div>
                        <span className="text-sm font-medium text-gray-700">{t("checkout.steps.shipping")}</span>
                    </div>

                    <div className="w-32 h-px bg-gray-300"></div>

                    <div className="flex items-center gap-4">
                        <div className={`w-11 h-11 rounded-full flex items-center justify-center text-sm font-medium transition-all
              ${step >= 2 ? 'bg-[#723966] text-white ring-4 ring-purple-100' : 'bg-gray-200 text-gray-400'}`}>
                            {step > 2 ? <Check className="w-5 h-5" /> : '2'}
                        </div>
                        <span className={`text-sm font-medium ${step >= 2 ? 'text-gray-700' : 'text-gray-400'}`}>
                            {t("checkout.steps.payment")}
                        </span>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-10">

                    {/* Form Section */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">

                            {/* Step 1 */}
                            {step === 1 && (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-semibold text-gray-800">{t("checkout.shipping.title")}</h2>

                                    <div className="grid md:grid-cols-2 gap-5">

                                        {/* Email */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                {t("checkout.form.email")}
                                            </label>
                                            <input name="email" type="email" value={formData.email} onChange={handleChange}
                                                placeholder="example@domain.com"
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#723966] transition ${errors.email ? 'border-red-500' : 'border-gray-300'}`} />
                                            {errors.email && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={14} /> {errors.email}</p>}
                                        </div>

                                        {/* Phone */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                {t("checkout.form.phone")}
                                            </label>
                                            <input name="phone" type="tel" value={formData.phone} onChange={handleChange}
                                                placeholder="0791234567"
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#723966] transition ${errors.phone ? 'border-red-500' : 'border-gray-300'}`} />
                                            {errors.phone && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={14} /> {errors.phone}</p>}
                                        </div>

                                        {/* First Name */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                {t("checkout.form.firstName")}
                                            </label>
                                            <input name="firstName" value={formData.firstName} onChange={handleChange}
                                                placeholder={isArabic ? "زيد" : "Zaid"}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#723966] transition ${errors.firstName ? 'border-red-500' : 'border-gray-300'}`} />
                                            {errors.firstName && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={14} /> {errors.firstName}</p>}
                                        </div>

                                        {/* Last Name */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                {t("checkout.form.lastName")}
                                            </label>
                                            <input name="lastName" value={formData.lastName} onChange={handleChange}
                                                placeholder={isArabic ? "العيّان" : "Elayan"}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#723966] transition ${errors.lastName ? 'border-red-500' : 'border-gray-300'}`} />
                                            {errors.lastName && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={14} /> {errors.lastName}</p>}
                                        </div>

                                        {/* Address */}
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                {t("checkout.form.address")}
                                            </label>
                                            <input name="address" value={formData.address} onChange={handleChange}
                                                placeholder={isArabic ? "عمان - جبل الحسين - شارع الرجاء - بناية 55" : "Amman - Jabal Al Hussein - Al Raja St - Building 55"}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#723966] transition ${errors.address ? 'border-red-500' : 'border-gray-300'}`} />
                                            {errors.address && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={14} /> {errors.address}</p>}
                                        </div>

                                        {/* Governorate */}
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                {t("checkout.form.city")}
                                            </label>
                                            <select
                                                value={selectedGovernorate}
                                                onChange={handleGovernorateChange}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#723966] transition ${errors.city ? 'border-red-500' : 'border-gray-300'}`}
                                            >
                                                <option value="">-- {isArabic ? 'اختر المحافظة' : 'Select Governorate'} --</option>
                                                {jordanGovernorates.map(gov => (
                                                    <option key={gov.name} value={gov.name}>
                                                        {isArabic ? gov.ar : gov.name} ({gov.shipping === 2.5 ? '2.5 JD' : '3 JD'} شحن)
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.city && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={14} /> {errors.city}</p>}
                                            {selectedGovernorate && (
                                                <p className="text-sm text-gray-600 mt-2">
                                                    تكلفة الشحن: <strong>{shipping.toFixed(2)} JD</strong>
                                                </p>
                                            )}
                                        </div>

                                        {/* Notes */}
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                {t("checkout.form.notes")} ({t("checkout.form.optional")})
                                            </label>
                                            <textarea name="notes" value={formData.notes} onChange={handleChange}
                                                placeholder={isArabic ? "اترك الطلب عند البوابة..." : "Leave at the gate..."}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#723966] transition"
                                                rows="4"></textarea>
                                        </div>
                                    </div>

                                    <button onClick={goToPayment} className="w-full py-4 bg-[#723966] text-white rounded-xl hover:bg-[#5f2c54] transition font-medium text-lg">
                                        {t("checkout.buttons.continueToPayment")}
                                    </button>
                                </div>
                            )}

                            {/* Step 2 */}
                            {step === 2 && (
                                <div className="space-y-8 py-6">
                                    <h2 className="text-2xl font-semibold text-gray-800 text-center">{t("checkout.payment.title")}</h2>

                                    <div className="space-y-4 max-w-xl mx-auto">
                                        <label className={`flex items-center justify-between p-6 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'cash' ? 'border-[#723966] bg-purple-50' : 'border-gray-200 hover:border-gray-300'}`}>
                                            <div className="flex items-center gap-4">
                                                <input type="radio" checked={paymentMethod === 'cash'} onChange={() => setPaymentMethod('cash')} className="w-5 h-5 text-[#723966]" />
                                                <div>
                                                    <p className="font-medium text-gray-800">{t("checkout.payment.cash")}</p>
                                                    <p className="text-sm text-gray-500">{t("checkout.payment.cashDesc")}</p>
                                                </div>
                                            </div>
                                        </label>

                                        <label className={`flex items-center justify-between p-6 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'click' ? 'border-[#723966] bg-purple-50' : 'border-gray-200 hover:border-gray-300'}`}>
                                            <div className="flex items-center gap-4">
                                                <input type="radio" checked={paymentMethod === 'click'} onChange={() => setPaymentMethod('click')} className="w-5 h-5 text-[#723966]" />
                                                <div>
                                                    <p className="font-medium text-gray-800">{t("checkout.payment.click")}</p>
                                                    <p className="text-sm text-gray-500">{t("checkout.payment.clickDesc")}</p>
                                                </div>
                                            </div>
                                            <span className="bg-[#723966] text-white px-4 py-1 rounded-full text-sm font-medium">
                                                {t("checkout.payment.fast")}
                                            </span>
                                        </label>
                                    </div>

                                    <div className="text-center pt-8">
                                        <p className="text-4xl font-light text-gray-800">JD {total.toFixed(2)}</p>
                                        <p className="text-sm text-gray-500">{t("checkout.payment.totalAmount")}</p>
                                    </div>

                                    <div className="flex gap-4">
                                        <button onClick={() => setStep(1)} className="px-8 py-4 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition font-medium">
                                            {t("checkout.buttons.back")}
                                        </button>
                                        <button
                                            onClick={placeOrder}
                                            disabled={isLoading}
                                            className="flex-1 py-4 bg-[#723966] text-white rounded-xl font-medium hover:shadow-lg transition flex items-center justify-center gap-2 disabled:opacity-70"
                                        >
                                            {isLoading ? (
                                                <>
                                                    <Loader2 className="animate-spin" size={20} />
                                                    {t("checkout.buttons.processing")}
                                                </>
                                            ) : (
                                                <>
                                                    {paymentMethod === 'cash'
                                                        ? t("checkout.buttons.confirmCash")
                                                        : t("checkout.buttons.payWithClick")
                                                    } JD {total.toFixed(2)}
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-7 sticky top-8">
                            <h3 className="font-semibold text-gray-800 mb-6 flex items-center gap-3">
                                <Package className="w-5 h-5 text-[#723966]" />
                                {t("checkout.summary.title") || "Order Summary"}
                            </h3>

                            <div className="space-y-4 mb-6">
                                {cartItems.map(item => {
                                    const displayPrice = item.finalPrice || item.price;
                                    const lineTotal = (displayPrice * item.quantity).toFixed(2);
                                    return (
                                        <div key={item.id} className="flex justify-between text-sm">
                                            <span className="text-gray-600">
                                                {isArabic ? item.name_ar : item.name_en} × {item.quantity}
                                            </span>
                                            <span className="font-medium">JD{lineTotal}</span>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="border-t pt-5 space-y-3">
                                <div className="flex justify-between text-gray-600">
                                    <span>{t("checkout.summary.subtotal") || "Subtotal"}</span>
                                    <span>JD{subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>{t("checkout.summary.shipping") || "Shipping"}</span>
                                    <span>JD{shipping.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-xl font-bold pt-4 border-t">
                                    <span>{t("checkout.summary.total") || "Total"}</span>
                                    <span className="text-[#723966]">JD{total.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}