import { useEffect } from 'react'
import './App.css'
import FeaturedUser from './components/FeaturedUser'
import UserCard from './components/UserCard'
import Loading from './components/Loading'
import ErrorMessage from './components/ErrorMessage'
import Pagination from './components/Pagination'
import useFetchUsers from './components/useFetchUsers'

function App() {
  const { users, featuredUser, loading, error, pagination, fetchUsers } = useFetchUsers()

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers(1)
  }, [])

  const handlePageChange = (page) => {
    fetchUsers(page)
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleRefresh = () => {
    fetchUsers(pagination?.currentPage || 1)
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1 className="title">
          <span className="emoji">🎯</span>
          Random User Explorer
        </h1>
        <p className="subtitle">Discover amazing people from around the world</p>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Loading State */}
        {loading && <Loading />}

        {/* Error State */}
        {error && !loading && (
          <ErrorMessage message={error} onRetry={handleRefresh} />
        )}

        {/* Featured User + Users Grid */}
        {!loading && !error && users.length > 0 && (
          <>
            {/* Featured User Section */}
            <FeaturedUser user={featuredUser} />

            {/* Section Divider */}
            <div className="section-divider">
              <div className="divider-line"></div>
              <h2 className="section-title">
                <span className="section-icon">👥</span>
                All Users
                <span className="section-icon">👥</span>
              </h2>
              <div className="divider-line"></div>
            </div>

            {/* Users Grid */}
            <div className="users-grid">
              {users.map((user, index) => (
                <UserCard key={user.login?.uuid || index} user={user} />
              ))}
            </div>

            {/* Pagination */}
            <Pagination 
              pagination={pagination}
              onPageChange={handlePageChange}
              loading={loading}
            />

            {/* Refresh Button */}
            <button 
              className="refresh-button"
              onClick={handleRefresh}
              disabled={loading}
            >
              {loading ? 'Loading...' : '🔄 Refresh & Get New Featured User'}
            </button>
          </>
        )}

        {/* No Data State */}
        {!loading && !error && users.length === 0 && (
          <div className="no-data">
            <span className="emoji">🤷‍♂️</span>
            <p>No users found</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>Built with ❤️ using React + Vite | API: FreeAPI.app</p>
        <p className="footer-note">
          Showing {users.length} users | Page {pagination?.currentPage || 0} of {pagination?.totalPages || 0}
        </p>
      </footer>
    </div>
  )
}

export default App
