import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { EyeIcon, TruckIcon, CheckCircleIcon, XCircleIcon, ClockIcon, XMarkIcon } from "@heroicons/react/24/outline";

const API_URL = "https://api.dr-deemaproducts.com/api/orders";

// قائمة المحافظات مع تكاليف التوصيل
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

// دالة للحصول على تكلفة التوصيل بناءً على اسم المدينة
const getShippingCost = (cityName) => {
    if (!cityName) return null;

    const normalizedCity = cityName.trim().toLowerCase();

    const governorate = jordanGovernorates.find(gov =>
        gov.name.toLowerCase() === normalizedCity ||
        gov.ar === cityName || // في حال كان الاسم عربي
        gov.ar.toLowerCase().includes(normalizedCity) ||
        normalizedCity.includes(gov.name.toLowerCase())
    );

    return governorate ? governorate.shipping : null;
};

// دالة لعرض اسم المدينة بشكل جميل (بالعربي إن وجد)
const getDisplayCityName = (cityName) => {
    if (!cityName) return "غير محدد";

    const gov = jordanGovernorates.find(g =>
        g.name.toLowerCase() === cityName.trim().toLowerCase() ||
        g.ar === cityName
    );

    return gov ? gov.ar : cityName; // إظهار الاسم العربي إن وجد، وإلا الاسم كما هو
};

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Fetch Orders
    const fetchOrders = async () => {
        try {
            setLoading(true);
            const res = await axios.get(API_URL);

            const ordersData = Array.isArray(res.data) ? res.data : res.data.data || [];

            setOrders(ordersData);
            console.log("Orders loaded:", ordersData);
        } catch (err) {
            console.error("Error fetching orders:", err);
            Swal.fire("Error", "Failed to load orders", "error");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // Open Order Details Modal
    const openOrderDetails = (order) => {
        setSelectedOrder(order);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedOrder(null);
    };

    const handleDeleteOrder = async (orderId) => {
        const result = await Swal.fire({
            title: "هل أنت متأكد؟",
            text: "سيتم حذف الطلب نهائيًا ولا يمكن التراجع!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#975595",
            cancelButtonColor: "#d33",
            confirmButtonText: "نعم، احذف",
            cancelButtonText: "إلغاء"
        });

        if (!result.isConfirmed) return;

        try {
            await axios.delete(`${API_URL}/${orderId}`);

            // حذف الطلب من الواجهة مباشرة
            setOrders(prev => prev.filter(order => order.id !== orderId));

            Swal.fire("تم الحذف!", "تم حذف الطلب بنجاح.", "success");

            // إغلاق المودال
            closeModal();

        } catch (error) {
            console.error(error);
            Swal.fire("خطأ", "فشل حذف الطلب", "error");
        }
    };


    // Status Badge Color
    const getStatusBadge = (status) => {
        switch (status) {
            case "pending":
                return "bg-yellow-100 text-yellow-800 border border-yellow-300";
            case "processing":
                return "bg-blue-100 text-blue-800 border border-blue-300";
            case "shipped":
                return "bg-purple-100 text-purple-800 border border-purple-300";
            case "delivered":
                return "bg-green-100 text-green-800 border border-green-300";
            case "cancelled":
                return "bg-red-100 text-red-800 border border-red-300";
            default:
                return "bg-gray-100 text-gray-800 border border-gray-300";
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case "pending": return <ClockIcon className="w-5 h-5" />;
            case "processing": return <TruckIcon className="w-5 h-5" />;
            case "shipped": return <TruckIcon className="w-5 h-5" />;
            case "delivered": return <CheckCircleIcon className="w-5 h-5" />;
            case "cancelled": return <XCircleIcon className="w-5 h-5" />;
            default: return <ClockIcon className="w-5 h-5" />;
        }
    };

    return (
        <section className="p-8 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900">Orders Management</h1>
                        <p className="text-gray-600 mt-2">View and manage all customer orders</p>
                    </div>
                    <div className="text-2xl font-bold text-[#602B4F]">
                        Total: <span className="text-[#975595]">{orders.length}</span> Orders
                    </div>
                </div>

                {/* Loading */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-16 w-16 border-8 border-[#975595] border-t-transparent"></div>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
                        {orders.map((order) => {
                            const shippingCost = getShippingCost(order.city);
                            const displayCity = getDisplayCityName(order.city);

                            return (
                                <div
                                    key={order.id}
                                    onClick={() => openOrderDetails(order)}
                                    className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all cursor-pointer group"
                                >
                                    <div className="bg-gradient-to-r from-[#602B4F] to-[#975595] p-5 text-white">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-xl font-bold">{order.order_number}</h3>
                                                <p className="text-sm opacity-90 mt-1">{order.customer_name}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-2xl font-bold">JD {order.total - 10}</p>
                                                <p className="text-xs opacity-80">{new Date(order.created_at).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${getStatusBadge(order.status)}`}>
                                                {getStatusIcon(order.status)}
                                                <span className="capitalize">{order.status}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <EyeIcon className="w-5 h-5 group-hover:text-[#975595] transition" />
                                                <span className="text-sm">View Details</span>
                                            </div>
                                        </div>

                                        <div className="space-y-3 text-sm text-gray-600">
                                            <p><strong>Phone:</strong> {order.phone}</p>
                                            <p>
                                                <strong>City:</strong> {displayCity}
                                                {shippingCost !== null && (
                                                    <span className="ml-2 text-[#975595] font-bold">
                                                        (توصيل: JD {shippingCost})
                                                    </span>
                                                )}
                                            </p>
                                            <p><strong>Items:</strong> {order.items.reduce((acc, item) => acc + item.quantity, 0)} products</p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Order Details Modal */}
                {isModalOpen && selectedOrder && (
                    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 overflow-y-auto">
                        <div className="custom-container bg-white rounded-3xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
                            <div className="bg-gradient-to-r from-[#602B4F] to-[#975595] p-6 text-white rounded-t-3xl">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h2 className="text-3xl font-bold">Order {selectedOrder.order_number}</h2>
                                        <p className="mt-1">Placed on {new Date(selectedOrder.created_at).toLocaleString()}</p>
                                    </div>
                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => handleDeleteOrder(selectedOrder.id)}
                                            className="p-3 bg-red-500 hover:bg-red-600 text-white rounded-full transition"
                                            title="Delete Order"
                                        >
                                            <XCircleIcon className="w-7 h-7" />
                                        </button>

                                        <button
                                            onClick={closeModal}
                                            className="p-3 bg-white/20 hover:bg-white/30 rounded-full transition"
                                        >
                                            <XMarkIcon className="w-7 h-7" />
                                        </button>
                                    </div>

                                </div>
                            </div>

                            <div className="p-8 space-y-8">
                                {/* Customer Info */}
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-4">Customer Information</h3>
                                        <div className="space-y-3 text-gray-700">
                                            <p><strong>Name:</strong> {selectedOrder.customer_name}</p>
                                            <p><strong>Email:</strong> {selectedOrder.email}</p>
                                            <p><strong>Phone:</strong> {selectedOrder.phone}</p>
                                            <p><strong>Address:</strong> {selectedOrder.address}{selectedOrder.apartment ? `, ${selectedOrder.apartment}` : ""}</p>

                                            <p>
                                                <strong>City:</strong> {getDisplayCityName(selectedOrder.city)}
                                                {getShippingCost(selectedOrder.city) !== null && (
                                                    <span className="ml-2 text-[#975595] font-bold">
                                                        (توصيل: JD {getShippingCost(selectedOrder.city)})
                                                    </span>
                                                )}
                                            </p>

                                            {selectedOrder.postal_code && <p><strong>Postal Code:</strong> {selectedOrder.postal_code}</p>}
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h3>
                                        <div className="bg-gray-50 rounded-2xl p-6 space-y-4">
                                            <div className="flex justify-between"><span>Subtotal</span> <span>JD {selectedOrder.subtotal}</span></div>
                                            <div className="flex justify-between text-xl font-bold text-[#602B4F]">
                                                <span>Total</span>
                                                <span>JD {selectedOrder.total - 10}</span>
                                            </div>

                                            <div className="pt-4 border-t border-gray-300">
                                                <div className="flex justify-between"><span>Payment Method</span> <span className="capitalize">{selectedOrder.payment_method}</span></div>
                                                <div className="flex justify-between mt-2"><span>Status</span>
                                                    <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${getStatusBadge(selectedOrder.status)}`}>
                                                        {getStatusIcon(selectedOrder.status)}
                                                        <span className="capitalize">{selectedOrder.status}</span>
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Order Items */}
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4">Order Items</h3>
                                    <div className="space-y-4">
                                        {selectedOrder.items.map((item, index) => (
                                            <div key={index} className="bg-gray-50 rounded-2xl p-5 flex justify-between items-center">
                                                <div>
                                                    <h4 className="font-semibold text-gray-900">{item.product_name}</h4>
                                                    <p className="text-sm text-gray-600">Quantity: {item.quantity} × JD {item.price}</p>
                                                </div>
                                                <div className="text-xl font-bold text-[#975595]">JD {item.total}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Notes */}
                                {selectedOrder.notes && (
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-4">Customer Notes</h3>
                                        <p className="bg-gray-50 rounded-2xl p-5 text-gray-700 italic">"{selectedOrder.notes}"</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}