import { useState, useEffect, useRef } from 'react'
import MessageList from './MessageList'
import MessageInput from './MessageInput'
import UserList from './UserList'
import '../styles/ChatWindow.css'

function ChatWindow({ room, user, socket, onlineUsers }) {
  const [messages, setMessages] = useState([])
  const [typingUsers, setTypingUsers] = useState([])
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (!socket) return
    socket.on('receive_message', (data) => {
      setMessages((prev) => [...prev, data])
    })
    socket.on('user_typing', (data) => {
      if (!typingUsers.includes(data.username)) {
        setTypingUsers((prev) => [...prev, data.username])
      }
    })
    socket.on('user_stop_typing', (data) => {
      setTypingUsers((prev) => prev.filter((u) => u !== data.username))
    })
    socket.on('user_joined', (data) => {
      setMessages((prev) => [...prev, { ...data, isSystemMessage: true }])
    })
    socket.on('user_left', (data) => {
      setMessages((prev) => [...prev, { ...data, isSystemMessage: true }])
    })
    return () => {
      socket.off('receive_message')
      socket.off('user_typing')
      socket.off('user_stop_typing')
      socket.off('user_joined')
      socket.off('user_left')
    }
  }, [socket, typingUsers])

  const handleSendMessage = (message) => {
    socket.emit('send_message', {
      userId: user.id,
      username: user.username,
      roomId: room._id,
      message,
      timestamp: new Date(),
    })
  }

  const handleTyping = () => {
    socket.emit('typing', {
      roomId: room._id,
      username: user.username,
    })
  }

  const handleStopTyping = () => {
    socket.emit('stop_typing', {
      roomId: room._id,
      username: user.username,
    })
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h2>{room.name}</h2>
        <p className="room-description">{room.description || 'No description'}</p>
      </div>
      <div className="chat-main">
        <div className="messages-section">
          <MessageList messages={messages} />
          {typingUsers.length > 0 && (
            <div className="typing-indicator">
              {typingUsers.join(', ')} {typingUsers.length > 1 ? 'are' : 'is'} typing...
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <UserList users={onlineUsers} />
      </div>
      <MessageInput
        onSendMessage={handleSendMessage}
        onTyping={handleTyping}
        onStopTyping={handleStopTyping}
      />
    </div>
  )
}

export default ChatWindow