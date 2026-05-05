import './UserCard.css'

function UserCard({ user }) {
  return (
    <div className="user-card">
      {/* Profile Image */}
      <div className="profile-image-container">
        <img 
          src={user.picture?.large} 
          alt={`${user.name?.first} ${user.name?.last}`}
          className="profile-image"
        />
        <div className="image-glow"></div>
      </div>

      {/* User Info */}
      <div className="user-info">
        <h2 className="user-name">
          {user.name?.title} {user.name?.first} {user.name?.last}
        </h2>
        
        <div className="info-grid">
          <div className="info-item">
            <span className="info-icon">📧</span>
            <div>
              <p className="info-label">Email</p>
              <p className="info-value">{user.email}</p>
            </div>
          </div>

          <div className="info-item">
            <span className="info-icon">📱</span>
            <div>
              <p className="info-label">Phone</p>
              <p className="info-value">{user.phone}</p>
            </div>
          </div>

          <div className="info-item">
            <span className="info-icon">🎂</span>
            <div>
              <p className="info-label">Age</p>
              <p className="info-value">{user.dob?.age} years old</p>
            </div>
          </div>

          <div className="info-item">
            <span className="info-icon">📍</span>
            <div>
              <p className="info-label">Location</p>
              <p className="info-value">
                {user.location?.city}, {user.location?.country}
              </p>
            </div>
          </div>

          <div className="info-item">
            <span className="info-icon">🆔</span>
            <div>
              <p className="info-label">Username</p>
              <p className="info-value">{user.login?.username}</p>
            </div>
          </div>

          <div className="info-item">
            <span className="info-icon">🌍</span>
            <div>
              <p className="info-label">Nationality</p>
              <p className="info-value">{user.nat}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserCard
