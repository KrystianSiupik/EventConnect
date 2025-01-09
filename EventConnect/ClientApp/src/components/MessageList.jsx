import React, { useEffect, useState } from "react";
import axios from "axios";

const MessageList = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedMessages, setSelectedMessages] = useState([]);
    const [filters, setFilters] = useState({
        dateFrom: "",
        dateTo: "",
        searchName: "", // Filtr wyszukiwania po nazwie
    });
    const [page, setPage] = useState(1);
    const [messagesPerPage] = useState(5);
    const [replyingMessageId, setReplyingMessageId] = useState(null);
    const [replyText, setReplyText] = useState("");
    const [replyEmail, setReplyEmail] = useState("");

    // Pobieranie wiadomości z API
    const fetchMessages = async (token) => {
        try {
            const response = await axios.get("https://localhost:7127/api/message", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            return response.data;
        } catch (error) {
            console.error(
                "Error fetching messages:",
                error.response || error.message
            );
            throw error;
        }
    };

    // Zastosowanie filtrów daty i wyszukiwania po nazwie
    const filteredMessages = messages
        .filter((message) => {
            const messageDate = new Date(message.createdAt);
            const dateFrom = new Date(filters.dateFrom);
            const dateTo = new Date(filters.dateTo);

            const isAfterFrom = filters.dateFrom ? messageDate >= dateFrom : true;
            const isBeforeTo = filters.dateTo ? messageDate <= dateTo : true;

            return isAfterFrom && isBeforeTo;
        })
        .filter((message) =>
            message.name.toLowerCase().includes(filters.searchName.toLowerCase())
        ); // Filtr po nazwie

    // Paginacja wiadomości
    const indexOfLastMessage = page * messagesPerPage;
    const indexOfFirstMessage = indexOfLastMessage - messagesPerPage;
    const currentMessages = filteredMessages.slice(
        indexOfFirstMessage,
        indexOfLastMessage
    );

    const handlePageChange = (newPage) => {
        setPage(newPage);
    };

    // Funkcja do zaznaczania/odznaczania wszystkich wiadomości
    const handleSelectAll = (event) => {
        if (event.target.checked) {
            setSelectedMessages(currentMessages.map((message) => message.id));
        } else {
            setSelectedMessages([]);
        }
    };

    // Funkcja do zaznaczania/odznaczania pojedynczej wiadomości
    const handleSelectMessage = (event, messageId) => {
        if (event.target.checked) {
            setSelectedMessages([...selectedMessages, messageId]);
        } else {
            setSelectedMessages(selectedMessages.filter((id) => id !== messageId));
        }
    };

    // Funkcja do usuwania wybranych wiadomości
    const handleDelete = async () => {
        try {
            const token = localStorage.getItem("authToken");
            await axios.delete("https://localhost:7127/api/message", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                data: selectedMessages,
            });
            // Filtruj usunięte wiadomości
            setMessages(
                messages.filter((message) => !selectedMessages.includes(message.id))
            );
            setSelectedMessages([]); // Resetowanie zaznaczeń
        } catch (error) {
            setError("Failed to delete messages.");
        }
    };

    // Funkcja do wysyłania odpowiedzi
    const handleSendReply = async () => {
        try {
            const token = localStorage.getItem("authToken");
            await axios.post(
                "https://localhost:7127/api/message/respond",
                {
                    Id: replyingMessageId,
                    Response: replyText,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            setReplyingMessageId(null);
            setReplyText("");
            setReplyEmail("");
        } catch (error) {
            setError("Failed to send reply.");
        }
    };

    // Ładowanie wiadomości
    useEffect(() => {
        const token = localStorage.getItem("authToken");

        if (!token) {
            setError("User is not authenticated.");
            setLoading(false);
            return;
        }

        const loadMessages = async () => {
            try {
                const data = await fetchMessages(token);
                setMessages(data.$values);
            } catch (err) {
                setError(err.response?.data || "Failed to load messages.");
            } finally {
                setLoading(false);
            }
        };

        loadMessages();
    }, []);

    if (loading) {
        return <p>Loading messages...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div className="flex flex-col bg-gray-800 text-white min-h-screen">
            {/* Filtry */}
            <div className="flex">
                <div className="w-full md:w-1/4 p-4 bg-gray-900 text-white">
                    <h2 className="font-bold text-xl mb-4">Filters</h2>
                    <div>
                        <label className="block mb-2">Search by Name</label>
                        <input
                            type="text"
                            value={filters.searchName}
                            onChange={(e) =>
                                setFilters({ ...filters, searchName: e.target.value })
                            }
                            placeholder="Search by name"
                            className="w-full mb-4 p-2 border border-gray-600 rounded text-black"
                        />
                        <label className="block mb-2">Date From</label>
                        <input
                            type="date"
                            value={filters.dateFrom}
                            onChange={(e) =>
                                setFilters({ ...filters, dateFrom: e.target.value })
                            }
                            className="w-full mb-4 p-2 border border-gray-600 rounded text-black"
                        />
                        <label className="block mb-2">Date To</label>
                        <input
                            type="date"
                            value={filters.dateTo}
                            onChange={(e) =>
                                setFilters({ ...filters, dateTo: e.target.value })
                            }
                            className="w-full mb-4 p-2 border border-gray-600 rounded text-black"
                        />
                        <button
                            onClick={() =>
                                setFilters({ dateFrom: "", dateTo: "", searchName: "" })
                            }
                            className="w-full px-4 py-2 mt-4 bg-gray-600 text-black rounded hover:bg-gray-500"
                        >
                            Clear Filters
                        </button>
                    </div>
                </div>

                {/* Zakładki */}

                {/* Wiadomości */}
                <div className="flex-1 w-full p-4 bg-gray-800 text-white">
                    <h2 className="font-bold text-xl mb-4">Messages</h2>

                    <div className="flex items-center mb-4 justify-between">
                        <div className="">
                            <input
                                type="checkbox"
                                onChange={handleSelectAll}
                                checked={currentMessages.length === selectedMessages.length}
                                className="mr-2"
                            />{" "}
                            Select All
                        </div>
                        <button
                            onClick={handleDelete}
                            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                        >
                            Delete Selected
                        </button>
                    </div>

                    {currentMessages.length === 0 ? (
                        <p>No messages available.</p>
                    ) : (
                        <ul>
                            {currentMessages.map((message) => (
                                <li
                                    key={message.id}
                                    className="flex items-center mb-4 p-4 border-b border-gray-600"
                                >
                                    <input
                                        type="checkbox"
                                        checked={selectedMessages.includes(message.id)}
                                        onChange={(e) => handleSelectMessage(e, message.id)}
                                        className="mr-4"
                                    />
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg">
                                            {message.name} ({message.email})
                                        </h3>
                                        <p className="text-sm">{message.text}</p>
                                        <small className="text-gray-400">
                                            {new Date(message.createdAt).toLocaleString()}
                                        </small>
                                    </div>
                                    <button
                                        onClick={() => {
                                            setReplyingMessageId(message.id);
                                            setReplyEmail(message.email); // Automatyczne ustawienie email odbiorcy
                                        }}
                                        className="ml-4 text-blue-400"
                                    >
                                        Reply
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}

                    {/* Paginacja */}
                    <div className="mt-4 flex justify-center">
                        <button
                            onClick={() => handlePageChange(page - 1)}
                            disabled={page === 1}
                            className="px-4 py-2 mr-2 bg-gray-600 text-white rounded hover:bg-gray-500"
                        >
                            Previous
                        </button>
                        <button
                            onClick={() => handlePageChange(page + 1)}
                            disabled={indexOfLastMessage >= filteredMessages.length}
                            className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-500"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            {/* Pole do pisania wiadomości na dole strony */}
            {replyingMessageId && (
                <div className="w-full p-4 bg-gray-900 text-white">
                    <h3 className="font-semibold text-lg mb-2">Write a Reply</h3>
                    <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Write your reply..."
                        className="w-full p-2 mb-2 border border-gray-600 rounded text-black"
                    />
                    <input
                        type="email"
                        value={replyEmail}
                        onChange={(e) => setReplyEmail(e.target.value)}
                        placeholder="Recipient's email"
                        className="w-full p-2 mb-2 border border-gray-600 rounded text-black"
                        disabled
                    />
                    <button
                        onClick={handleSendReply}
                        className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-500"
                    >
                        Send Reply
                    </button>
                </div>
            )}
        </div>
    );
};

export default MessageList;
