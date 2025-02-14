import React, { useEffect, useRef, useState } from 'react';
import { useChat } from "../context/chatContext";

const ChatWindow = ({ match, onClose }) => {
    const [inputMessage, setInputMessage] = useState('');
    const { messages, sendMessage } = useChat();
    const messagesEndRef = useRef(null);

    const filteredMessages = messages.filter(msg =>
        (msg.senderId === match.id || msg.receiverId === match.id)
    );

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [filteredMessages]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputMessage.trim()) {
            sendMessage(match.id, inputMessage);
            setInputMessage('');
        }
    };

    return (
        <div className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <button
                    onClick={onClose}
                    className="text-[#F24822] font-bold"
                >
                    ← Back
                </button>
                <h3 className="text-[#F24822] font-bold">{match.fullname}</h3>
            </div>

            <div className="flex-1 overflow-y-auto mb-4">
                {filteredMessages.map(message => (
                    <div
                        key={message.id}
                        className={`mb-4 flex ${message.senderId === match.id ? 'justify-start' : 'justify-end'}`}
                    >
                        <div
                            className={`max-w-[70%] p-3 rounded-lg ${message.senderId === match.id
                                ? 'bg-gray-100'
                                : 'bg-[#F24822] text-white'
                                }`}
                        >
                            <p>{message.messageContent}</p>
                            <span className="text-xs opacity-75 block mt-1">
                                {new Date(message.sentAt).toLocaleTimeString()}
                            </span>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 border-2 border-gray-300 rounded-full px-4 py-2"
                />
                <button
                    type="submit"
                    className="bg-[#F24822] text-white rounded-full px-4 py-2 hover:bg-orange-600 transition-colors"
                >
                    Send
                </button>
            </form>
        </div>
    );
};

export default ChatWindow;