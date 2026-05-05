import './FeaturedUser.css'

function FeaturedUser({ user }) {
  if (!user) return null

  return (
    <div className="featured-user">
      <div className="featured-badge">
        <span className="star">⭐</span>
        <span>Featured User of the Moment</span>
        <span className="star">⭐</span>
      </div>

      <div className="featured-content">
        <div className="featured-image-wrapper">
          <div className="featured-glow-ring"></div>
          <div className="featured-glow-ring-2"></div>
          <img 
            src={user.picture?.large} 
            alt={`${user.name?.first} ${user.name?.last}`}
            className="featured-image"
          />
          <div className="featured-status">
            <span className="status-dot"></span>
            Online
          </div>
        </div>

        <div className="featured-info">
          <h2 className="featured-name">
            {user.name?.title} {user.name?.first} {user.name?.last}
          </h2>
          
          <p className="featured-username">@{user.login?.username}</p>
          
          <div className="featured-stats">
            <div className="stat-item">
              <span className="stat-icon">🎂</span>
              <div>
                <p className="stat-value">{user.dob?.age}</p>
                <p className="stat-label">Years Old</p>
              </div>
            </div>
            
            <div className="stat-divider"></div>
            
            <div className="stat-item">
              <span className="stat-icon">📍</span>
              <div>
                <p className="stat-value">{user.location?.city}</p>
                <p className="stat-label">{user.location?.country}</p>
              </div>
            </div>
            
            <div className="stat-divider"></div>
            
            <div className="stat-item">
              <span className="stat-icon">🌍</span>
              <div>
                <p className="stat-value">{user.nat}</p>
                <p className="stat-label">Nationality</p>
              </div>
            </div>
          </div>

          <div className="featured-contact">
            <a href={`mailto:${user.email}`} className="contact-btn email-btn">
              <span>📧</span>
              <span>Email</span>
            </a>
            <a href={`tel:${user.phone}`} className="contact-btn phone-btn">
              <span>📱</span>
              <span>Call</span>
            </a>
          </div>

          <div className="featured-details">
            <div className="detail-row">
              <span className="detail-icon">📧</span>
              <span className="detail-text">{user.email}</span>
            </div>
            <div className="detail-row">
              <span className="detail-icon">📱</span>
              <span className="detail-text">{user.phone}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="featured-decoration">
        <div className="decoration-circle circle-1"></div>
        <div className="decoration-circle circle-2"></div>
        <div className="decoration-circle circle-3"></div>
      </div>
    </div>
  )
}

export default FeaturedUser
