import React from 'react';

// Avatars
const UserAvatar = () => <div className="avatar user">You</div>;
const BotAvatar = () => <div className="avatar">🤖</div>;

// Main Message Component
export function MessageBubble({ m }) {
  const isUser = m.role === "user";
  
  return (
    <div className={`message-bubble-row ${isUser ? 'user' : 'assistant'}`}>
      {!isUser && <BotAvatar />}
      <div className={`message-bubble ${isUser ? 'user' : 'assistant'}`}>
        {/* You can add 'react-markdown' here later to render markdown */}
        {m.text}
      </div>
      {isUser && <UserAvatar />}
    </div>
  );
}

// "Bot is typing" indicator
export function LoadingBubble() {
  return (
    <div className="message-bubble-row assistant">
      <BotAvatar />
      <div className="message-bubble assistant">
        <div className="loading-bubble">
          <div className="loading-dot"></div>
          <div className="loading-dot"></div>
          <div className="loading-dot"></div>
        </div>
      </div>
    </div>
  );
}