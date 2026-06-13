import { useState, useRef } from 'react'
import '../styles/MessageInput.css'

function MessageInput({ onSendMessage, onTyping, onStopTyping }) {
  const [message, setMessage] = useState('')
  const typingTimeoutRef = useRef(null)

  const handleChange = (e) => {
    setMessage(e.target.value)
    onTyping()
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }
    typingTimeoutRef.current = setTimeout(() => {
      onStopTyping()
    }, 1000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (message.trim()) {
      onSendMessage(message)
      setMessage('')
      onStopTyping()
    }
  }

  return (
    <form className="message-input-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Type a message..."
        value={message}
        onChange={handleChange}
      />
      <button type="submit">Send</button>
    </form>
  )
}

export default MessageInput