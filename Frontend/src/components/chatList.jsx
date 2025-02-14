import React from 'react';
import { useChat } from '../context/chatContext';

const ChatList = () => {
    const { matches, onlineUsers } = useChat();

    return (
        <div className="chat-list">
            {matches.map(match => {
                const otherUser = match.userOne.id === user.id ? match.userTwo : match.userOne;
                return (
                    <div key={match.id} className="chat-item">
                        <img src={otherUser.profilePicture} alt={otherUser.name} />
                        <div>
                            <h3>{otherUser.fullname}</h3>
                            {onlineUsers.includes(otherUser.id) && <span className="online-dot" />}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default ChatList;