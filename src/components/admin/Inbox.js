import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import {
    InboxIcon,
    UserIcon,
    PhoneIcon,
    EnvelopeIcon,
    ChatBubbleLeftEllipsisIcon,
    TrashIcon,
    ClockIcon,
} from "@heroicons/react/24/outline";

const MySwal = withReactContent(Swal);

export default function Inbox() {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchContacts = async () => {
        try {
            setLoading(true);
            const res = await axios.get("https://api.dr-deemaproducts.com/api/contacts");
            if (res.data.status) {
                setContacts(res.data.data);
            }
        } catch (err) {
            MySwal.fire({
                icon: "error",
                title: "Failed!",
                text: "Could not load messages",
                timer: 3000,
                showConfirmButton: false,
            });
        } finally {
            setLoading(false);
        }
    };

    const deleteContact = async (id) => {
        const result = await MySwal.fire({
            title: "Delete this message?",
            text: "This action cannot be undone!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "Cancel",
            reverseButtons: true,
        });

        if (result.isConfirmed) {
            try {
                await axios.delete(`https://api.dr-deemaproducts.com/api/contacts/${id}`);
                setContacts(contacts.filter((c) => c.id !== id));

                MySwal.fire({
                    icon: "success",
                    title: "Deleted!",
                    text: "Message has been deleted.",
                    timer: 2000,
                    showConfirmButton: false,
                });
            } catch (err) {
                MySwal.fire({
                    icon: "error",
                    title: "Error!",
                    text: "Failed to delete the message.",
                });
            }
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);

    return (
        <section className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-extrabold text-gray-900 mb-4">Inbox Messages</h1>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="text-center py-32">
                        <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-orange-600"></div>
                        <p className="mt-6 text-xl text-gray-600">Loading messages...</p>
                    </div>
                )}

                {/* Empty State */}
                {!loading && contacts.length === 0 && (
                    <div className="text-center py-24 bg-white rounded-3xl shadow-2xl">
                        <InboxIcon className="w-32 h-32 text-gray-300 mx-auto mb-8" />
                        <h3 className="text-3xl font-bold text-gray-700">Your inbox is empty</h3>
                        <p className="text-gray-500 mt-4 text-lg">No contact messages received yet.</p>
                    </div>
                )}

                {/* Messages List */}
                {!loading && contacts.length > 0 && (
                    <div className="space-y-8">
                        {contacts.map((contact) => (
                            <div
                                key={contact.id}
                                className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden"
                            >
                                <div className="p-8">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="flex items-start gap-6">
                                            <div className="p-4 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl">
                                                <UserIcon className="w-10 h-10 text-white" />
                                            </div>
                                            <div>
                                                <h3 className="text-2xl font-bold text-gray-900">{contact.full_name}</h3>
                                                <div className="flex flex-wrap gap-6 text-gray-600 mt-3 text-sm">
                                                    <span className="flex items-center gap-2">
                                                        <EnvelopeIcon className="w-5 h-5" />
                                                        {contact.email}
                                                    </span>
                                                    <span className="flex items-center gap-2">
                                                        <PhoneIcon className="w-5 h-5" />
                                                        {contact.phone_number}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => deleteContact(contact.id)}
                                            className="p-3 bg-red-50 hover:bg-red-100 rounded-2xl transition group"
                                        >
                                            <TrashIcon className="w-6 h-6 text-red-600 group-hover:text-red-700" />
                                        </button>
                                    </div>

                                    <div className="bg-gray-50 rounded-2xl p-6">
                                        <div className="flex gap-4">
                                            <ChatBubbleLeftEllipsisIcon className="w-7 h-7 text-gray-500 mt-1 flex-shrink-0" />
                                            <p className="text-gray-800 leading-relaxed text-lg">
                                                {contact.message || "(No message content)"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between mt-6">
                                        <div className="flex items-center gap-2 text-gray-500">
                                            <ClockIcon className="w-5 h-5" />
                                            <span>
                                                {new Date(contact.created_at).toLocaleString("en-US", {
                                                    month: "short",
                                                    day: "numeric",
                                                    year: "numeric",
                                                    hour: "numeric",
                                                    minute: "2-digit",
                                                })}
                                            </span>
                                        </div>
                                        <span className="px-4 py-2 bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 rounded-full font-bold text-sm">
                                            New Message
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