import { useState } from 'react'
import '../styles/RoomList.css'

function RoomList({ rooms, currentRoom, onSelectRoom, onCreateRoom, onLogout, user }) {
  const [newRoomName, setNewRoomName] = useState('')
  const [showCreateForm, setShowCreateForm] = useState(false)

  const handleCreateRoom = (e) => {
    e.preventDefault()
    if (newRoomName.trim()) {
      onCreateRoom(newRoomName)
      setNewRoomName('')
      setShowCreateForm(false)
    }
  }

  return (
    <div className="room-list-container">
      <div className="room-list-header">
        <h2>💬 Rooms</h2>
        <button className="create-room-btn" onClick={() => setShowCreateForm(!showCreateForm)}>+</button>
      </div>
      {showCreateForm && (
        <form onSubmit={handleCreateRoom} className="create-room-form">
          <input
            type="text"
            placeholder="Room name..."
            value={newRoomName}
            onChange={(e) => setNewRoomName(e.target.value)}
            autoFocus
          />
          <button type="submit">Create</button>
        </form>
      )}
      <div className="rooms-list">
        {rooms.map((room) => (
          <div
            key={room._id}
            className={`room-item ${currentRoom?._id === room._id ? 'active' : ''}`}
            onClick={() => onSelectRoom(room)}
          >
            <div className="room-name">{room.name}</div>
            <div className="room-members">{room.members.length} members</div>
          </div>
        ))}
      </div>
      <div className="room-list-footer">
        <div className="user-info"><p>👤 {user.username}</p></div>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </div>
    </div>
  )
}

export default RoomList