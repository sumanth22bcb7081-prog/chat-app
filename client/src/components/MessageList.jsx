import '../styles/MessageList.css'

function MessageList({ messages }) {
  return (
    <div className="messages-list">
      {messages.map((msg, idx) => (
        <div
          key={idx}
          className={`message ${msg.isSystemMessage ? 'system-message' : 'user-message'}`}
        >
          {!msg.isSystemMessage && (
            <div className="message-header">
              <strong>{msg.username}</strong>
              <span className="message-time">
                {new Date(msg.timestamp).toLocaleTimeString()}
              </span>
            </div>
          )}
          <div className="message-content">{msg.message || msg.text}</div>
        </div>
      ))}
    </div>
  )
}

export default MessageList