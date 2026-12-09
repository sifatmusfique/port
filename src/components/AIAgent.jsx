"use client";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { FaTimes, FaPaperPlane } from "react-icons/fa";

const AIAgent = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "Hi! I'm Sifat's Assistant. How can I help you?",
            sender: "bot",
            timestamp: new Date(),
        },
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen && (messages.length > 1 || isTyping)) {
            scrollToBottom();
        }
    }, [messages, isOpen, isTyping]);

    useEffect(() => {
        if (isOpen) {
            setShowPopup(false);
            return;
        }

        let hideTimer = null;
        const showTimer = setTimeout(() => {
            setShowPopup(true);
            hideTimer = setTimeout(() => setShowPopup(false), 4000);
        }, 4000);

        return () => {
            clearTimeout(showTimer);
            if (hideTimer) clearTimeout(hideTimer);
        };
    }, [isOpen]);

    const suggestions = [
        "Tell me about Sifat's projects",
        "What are his skills?",
        "How can I contact him?",
        "Does he know Python?",
    ];

    const handleSendMessage = async (text) => {
        if (!text.trim()) return;

        const userMsg = {
            id: Date.now(),
            text: text,
            sender: "user",
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMsg]);
        setInputValue("");
        setIsTyping(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ message: text }),
            });

            const data = await response.json();

            if (response.ok) {
                const botMsg = {
                    id: Date.now() + 1,
                    text: data.response,
                    sender: "bot",
                    timestamp: new Date(),
                };
                setMessages((prev) => [...prev, botMsg]);
            } else {
                throw new Error(data.error || "Failed to fetch response");
            }
        } catch (error) {
            console.error("Error:", error);
            const errorMsg = {
                id: Date.now() + 1,
                text: "Sorry, I'm having trouble connecting to Sifat's brain right now. Please try again later!",
                sender: "bot",
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMsg]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSendMessage(inputValue);
        }
    };

    return (
        <>
            {/* Desktop-only one-time intro tooltip */}
            {showPopup && !isOpen && (
                <div className="hidden md:block fixed bottom-24 right-6 z-50 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-gray-900 shadow-xl animate-slide-up">
                    Sifat&apos;s Assistant
                    <div className="absolute -bottom-1 right-6 h-3 w-3 rotate-45 bg-white"></div>
                </div>
            )}

            {/* Floating Action Button */}
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 active:scale-95 transition-transform focus:outline-none cursor-pointer"
                aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
            >
                {isOpen ? (
                    <FaTimes size={24} />
                ) : (
                    <div className="h-full w-full rounded-full overflow-hidden p-0.5">
                        <Image
                            src="/ai-avatar.png"
                            alt="AI"
                            width={56}
                            height={56}
                            className="h-full w-full object-cover rounded-full"
                        />
                    </div>
                )}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-24 right-4 z-50 flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d18]/96 shadow-2xl sm:right-6 w-[calc(100vw-2rem)] sm:w-[400px] h-[calc(100svh-8rem)] max-h-[600px] min-h-[400px] animate-slide-up">
                    {/* Header */}
                    <div className="flex items-center justify-between bg-gradient-to-r from-blue-600/20 to-violet-600/20 p-4 border-b border-white/5 shrink-0">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 overflow-hidden relative">
                                <Image
                                    src="/ai-avatar.png"
                                    alt="AI Avatar"
                                    width={40}
                                    height={40}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-white">Sifat&apos;s Assistant</h3>
                                <p className="text-xs text-green-400 flex items-center gap-1">
                                    <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse"></span>
                                    Powered by Gemini
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="text-gray-400 hover:text-white transition-colors p-2 cursor-pointer"
                            aria-label="Close chat"
                        >
                            <FaTimes />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-700">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex w-full ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                            >
                                <div
                                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm flex-shrink-0 ${msg.sender === "user"
                                        ? "bg-blue-600 text-white rounded-br-sm"
                                        : "bg-gray-800 text-gray-100 rounded-bl-sm border border-white/5"
                                        }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex justify-start w-full">
                                <div className="bg-gray-800 rounded-2xl rounded-bl-sm px-4 py-3 border border-white/5">
                                    <div className="flex gap-1.5 items-center h-5">
                                        <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce"></span>
                                        <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce delay-100"></span>
                                        <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce delay-200"></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} className="h-1" />
                    </div>

                    {/* Suggestions */}
                    {messages.length < 2 && !isTyping && (
                        <div className="px-4 pb-3 shrink-0">
                            <p className="mb-2 text-xs text-gray-400 font-medium">Suggestions:</p>
                            <div className="flex flex-wrap gap-2">
                                {suggestions.map((s, i) => (
                                    <button
                                        key={i}
                                        type="button"
                                        onClick={() => handleSendMessage(s)}
                                        className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs text-blue-300 hover:bg-blue-500/20 transition-colors text-left cursor-pointer"
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Input Area */}
                    <div className="border-t border-white/10 p-4 bg-gray-900 shrink-0">
                        <div className="flex items-center gap-2 rounded-full bg-gray-800 px-4 py-2 border border-white/5 focus-within:border-blue-500/50 transition-colors">
                            <input
                                id="ai-agent-input"
                                name="ai-agent-input"
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Ask about Sifat..."
                                className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none w-full"
                            />
                            <button
                                type="button"
                                onClick={() => handleSendMessage(inputValue)}
                                disabled={!inputValue.trim()}
                                className="text-blue-500 hover:text-blue-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors p-1 cursor-pointer"
                                aria-label="Send message"
                            >
                                <FaPaperPlane />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default AIAgent;
