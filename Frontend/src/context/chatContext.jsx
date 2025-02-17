import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
// import { useAuth } from './AuthContext';
import { useAuth } from './authContext';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);
    const [messages, setMessages] = useState([]);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const [matches, setMatches] = useState([]);
    const { user, token } = useAuth();
    const [selectcetdMatch, setSelectedMatch] = useState(null);



    useEffect(() => {
        if (!user || !token) return;

        const newSocket = io(process.env.REACT_APP_API_URL, {
            auth: { token },
            transports: ['websocket']
        });

        setSocket(newSocket);

        // Fetch matches
        const fetchMatches = async () => {
            try {
                const response = await fetch(`${process.env.REACT_APP_API_URL}/chat/matches`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const data = await response.json();
                setMatches(data);
            } catch (error) {
                console.error('Error fetching matches:', error);
            }
        };
        fetchMatches();



        // Socket listeners
        newSocket.on('newMessage', (message) => {
            setMessages(prev => [...prev, message]);
        });

        newSocket.on('onlineUsers', (users) => {
            setOnlineUsers(users);
        });

        return () => newSocket.disconnect();
    }, [user, token]);

    const sendMessage = (receiverId, content) => {
        const tempId = Date.now();
        setMessages(prev => [...prev, {
            id: tempId,
            senderId: user.id,
            receiverId,
            messageContent: content,
            sentAt: new Date(),
            temp: true
        }]);
        socket?.emit('sendMessage', { receiverId, content });
    };

    return (
        <ChatContext.Provider value={{ socket, messages, sendMessage, onlineUsers, matches, selectcetdMatch, setSelectedMatch, currentUserId: user?.id }}>
            {children}
        </ChatContext.Provider>
    );
};

export const useChat = () => {
    const context = useContext(ChatContext);
    if (!context) {
        throw new Error('useChat must be used within a chatProvider');
    }
    return context;
} 