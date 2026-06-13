import '../styles/UserList.css'

function UserList({ users }) {
  return (
    <div className="user-list">
      <h3>👥 Online ({users.length})</h3>
      <div className="users">
        {users.map((user, idx) => (
          <div key={idx} className="user-item">
            <span className="online-indicator"></span>
            {user.username}
          </div>
        ))}
      </div>
    </div>
  )
}

export default UserList