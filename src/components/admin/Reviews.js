import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import {
    StarIcon,
    CheckCircleIcon,
    XCircleIcon,
    ClockIcon,
} from "@heroicons/react/24/outline";
import { StarIcon as StarSolid } from "@heroicons/react/24/solid";

const MySwal = withReactContent(Swal);

export default function Reviews() {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchReviews = async () => {
        try {
            setLoading(true);
            const res = await axios.get("https://api.dr-deemaproducts.com/api/reviews");
            if (res.data.status) {
                setReviews(res.data.data);
            }
        } catch (err) {
            MySwal.fire({
                icon: "error",
                title: "Failed!",
                text: "Could not load reviews",
                timer: 3000,
            });
        } finally {
            setLoading(false);
        }
    };

    const renderStars = (rating) => {
        return [...Array(5)].map((_, i) => (
            <span key={i}>
                {i < rating ? (
                    <StarSolid className="w-6 h-6 text-yellow-500" />
                ) : (
                    <StarIcon className="w-6 h-6 text-gray-300" />
                )}
            </span>
        ));
    };

    const toggleApproval = async (id, currentStatus) => {
        const action = currentStatus ? "reject" : "approve";
        const result = await MySwal.fire({
            title: `Are you sure you want to ${action} this review?`,
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: currentStatus ? "#ef4444" : "#10b981",
            confirmButtonText: currentStatus ? "Reject" : "Approve",
            cancelButtonText: "Cancel",
        });

        if (result.isConfirmed) {
            try {
                await axios.post(`/api/reviews/${id}/approve`, { approved: !currentStatus });
                setReviews(
                    reviews.map((r) =>
                        r.id === id ? { ...r, approved: !currentStatus } : r
                    )
                );
                MySwal.fire(
                    "Success!",
                    `Review has been ${!currentStatus ? "approved" : "rejected"}.`,
                    "success"
                );
            } catch (err) {
                MySwal.fire("Error!", "Operation failed.", "error");
            }
        }
    };

    useEffect(() => {
        fetchReviews();
    }, []);

    return (
        <section className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-12">
                    <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
                        Customer Reviews & Ratings
                    </h1>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="text-center py-32">
                        <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-yellow-600"></div>
                        <p className="mt-6 text-xl text-gray-600">Loading reviews...</p>
                    </div>
                )}

                {/* Empty State */}
                {!loading && reviews.length === 0 && (
                    <div className="text-center py-24 bg-white rounded-3xl shadow-2xl">
                        <StarIcon className="w-32 h-32 text-gray-300 mx-auto mb-8" />
                        <h3 className="text-3xl font-bold text-gray-700">No reviews yet</h3>
                        <p className="text-gray-500 mt-4 text-lg">
                            Customer reviews will appear here once approved.
                        </p>
                    </div>
                )}

                {/* Reviews List */}
                {!loading && reviews.length > 0 && (
                    <div className="space-y-8">
                        {reviews.map((review) => (
                            <div
                                key={review.id}
                                className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden"
                            >
                                <div className="p-8">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="flex items-center gap-4">
                                            <div className="p-4 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-2xl">
                                                <StarSolid className="w-10 h-10 text-white" />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2 mb-2">
                                                    {renderStars(review.rating)}
                                                    <span className="ml-3 text-2xl font-bold text-gray-900">
                                                        {review.rating}.0
                                                    </span>
                                                </div>
                                                <p className="text-gray-600 italic text-lg leading-relaxed">
                                                    "{review.comment || "No comment provided"}"
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex gap-3">
                                            {/* Approve / Reject Button */}
                                            <button
                                                onClick={() => toggleApproval(review.id, review.approved)}
                                                className={`p-3 rounded-2xl transition group ${review.approved
                                                    ? "bg-red-50 hover:bg-red-100"
                                                    : "bg-green-50 hover:bg-green-100"
                                                    }`}
                                            >
                                                {review.approved ? (
                                                    <XCircleIcon className="w-6 h-6 text-red-600 group-hover:text-red-700" />
                                                ) : (
                                                    <CheckCircleIcon className="w-6 h-6 text-green-600 group-hover:text-green-700" />
                                                )}
                                            </button>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between text-sm text-gray-500">
                                        <div className="flex items-center gap-2">
                                            <ClockIcon className="w-5 h-5" />
                                            <span>
                                                {new Date(review.created_at).toLocaleDateString("en-US", {
                                                    month: "long",
                                                    day: "numeric",
                                                    year: "numeric",
                                                })}
                                            </span>
                                        </div>
                                        <span
                                            className={`px-4 py-2 rounded-full font-semibold ${review.approved
                                                ? "bg-green-100 text-green-700"
                                                : "bg-yellow-100 text-yellow-700"
                                                }`}
                                        >
                                            {review.approved ? "Approved" : "Pending"}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}