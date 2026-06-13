import { useState, useEffect } from 'react'
import io from 'socket.io-client'
import axios from 'axios'
import RoomList from '../components/RoomList'
import ChatWindow from '../components/ChatWindow'
import '../styles/Chat.css'

function Chat({ user, onLogout }) {
  const [rooms, setRooms] = useState([])
  const [currentRoom, setCurrentRoom] = useState(null)
  const [socket, setSocket] = useState(null)
  const [onlineUsers, setOnlineUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const newSocket = io('http://localhost:5000', {
      auth: { token: localStorage.getItem('token') },
    })
    setSocket(newSocket)
    loadRooms()
    return () => newSocket.disconnect()
  }, [])

  const loadRooms = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/rooms/my-rooms', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      })
      setRooms(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error loading rooms:', error)
      setLoading(false)
    }
  }

  const handleCreateRoom = async (roomName) => {
    try {
      const response = await axios.post(
        'http://localhost:5000/api/rooms',
        { name: roomName, description: '' },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      )
      setRooms([...rooms, response.data])
      setCurrentRoom(response.data)
      socket.emit('user_join', {
        userId: user.id,
        username: user.username,
        roomId: response.data._id,
      })
    } catch (error) {
      console.error('Error creating room:', error)
    }
  }

  const handleSelectRoom = (room) => {
    setCurrentRoom(room)
    socket.emit('user_join', {
      userId: user.id,
      username: user.username,
      roomId: room._id,
    })
    socket.on('online_users', (users) => {
      setOnlineUsers(users)
    })
  }

  return (
    <div className="chat-container">
      <RoomList
        rooms={rooms}
        currentRoom={currentRoom}
        onSelectRoom={handleSelectRoom}
        onCreateRoom={handleCreateRoom}
        onLogout={onLogout}
        user={user}
      />
      {currentRoom ? (
        <ChatWindow
          room={currentRoom}
          user={user}
          socket={socket}
          onlineUsers={onlineUsers}
        />
      ) : (
        <div className="no-room-selected">Select a room to start chatting</div>
      )}
    </div>
  )
}

export default Chat