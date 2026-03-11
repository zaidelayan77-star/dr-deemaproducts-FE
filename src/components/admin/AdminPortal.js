import React from "react";
import {
    Squares2X2Icon,
    TagIcon,
    CubeIcon,
    InboxIcon,
    StarIcon,
    DocumentTextIcon,
    ArrowRightIcon,
    UsersIcon,
    ChatBubbleLeftRightIcon,
    ChartBarIcon,
} from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";

export default function AdminPortal() {
    const navigate = useNavigate();

    const menuItems = [
        {
            title: "Main Categories",
            icon: <Squares2X2Icon className="w-10 h-10" />,
            color: "from-blue-500 to-cyan-500",
            shadow: "shadow-blue-500/30",
            path: "/admin/portal/categories/main",
        },
        {
            title: "Sub Categories",
            icon: <TagIcon className="w-10 h-10" />,
            color: "from-purple-500 to-pink-500",
            shadow: "shadow-purple-500/30",
            path: "/admin/portal/categories/sub",
        },
        {
            title: "Products",
            icon: <CubeIcon className="w-10 h-10" />,
            color: "from-emerald-500 to-teal-500",
            shadow: "shadow-emerald-500/30",
            path: "/admin/portal/products",
        },
        {
            title: "Inbox",
            icon: <InboxIcon className="w-10 h-10" />,
            color: "from-orange-500 to-red-500",
            shadow: "shadow-orange-500/30",
            path: "/admin/portal/inbox",
            badge: 20,
        },
        {
            title: "Reviews & Ratings",
            icon: <StarIcon className="w-10 h-10" />,
            color: "from-yellow-500 to-amber-600",
            shadow: "shadow-yellow-500/30",
            path: "/admin/portal/reviews",
        },
        {
            title: "Orders & Requests",
            icon: <DocumentTextIcon className="w-10 h-10" />,
            color: "from-indigo-600 to-purple-600",
            shadow: "shadow-indigo-600/30",
            path: "/admin/portal/orders",
            badge: 15,
        },
    ];

    return (
        <section className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
                        Admin Portal
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Manage your website content, messages, orders, and reviews with power and style.
                    </p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                    <div className="bg-white rounded-2xl shadow-md p-6 text-center">
                        <UsersIcon className="w-10 h-10 text-blue-600 mx-auto mb-3" />
                        <p className="text-3xl font-bold text-gray-900">1,234</p>
                        <p className="text-sm text-gray-600">Total Visitors</p>
                    </div>
                    <div className="bg-white rounded-2xl shadow-md p-6 text-center">
                        <ChatBubbleLeftRightIcon className="w-10 h-10 text-green-600 mx-auto mb-3" />
                        <p className="text-3xl font-bold text-gray-900">35</p>
                        <p className="text-sm text-gray-600">New Messages</p>
                    </div>
                    <div className="bg-white rounded-2xl shadow-md p-6 text-center">
                        <CubeIcon className="w-10 h-10 text-purple-600 mx-auto mb-3" />
                        <p className="text-3xl font-bold text-gray-900">326</p>
                        <p className="text-sm text-gray-600">Active Products</p>
                    </div>
                    <div className="bg-white rounded-2xl shadow-md p-6 text-center">
                        <ChartBarIcon className="w-10 h-10 text-orange-600 mx-auto mb-3" />
                        <p className="text-3xl font-bold text-gray-900">4.9 ★</p>
                        <p className="text-sm text-gray-600">Average Rating</p>
                    </div>
                </div>

                {/* Main Menu Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {menuItems.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => navigate(item.path)}
                            className="group relative bg-white rounded-3xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                        >
                            <div
                                className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-90`}
                            />
                            <div className="relative p-8 text-white text-center">
                                <div className="mb-6 transform transition-transform group-hover:rotate-12">
                                    {item.icon}
                                </div>
                                <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                                <p className="text-white/80 text-sm">
                                    Click to manage {item.title.toLowerCase()}
                                </p>

                                {/* Notification Badge */}
                                {item.badge && (
                                    <span className="absolute top-4 right-4 bg-white text-gray-900 px-3 py-1 rounded-full text-sm font-bold shadow-md animate-pulse">
                                        {item.badge} New
                                    </span>
                                )}

                                {/* Arrow on Hover */}
                                <ArrowRightIcon className="w-8 h-8 mx-auto mt-6 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
                            </div>

                            {/* Glow Effect */}
                            <div
                                className={`absolute inset-0 ${item.shadow} blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-500`}
                            />
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}