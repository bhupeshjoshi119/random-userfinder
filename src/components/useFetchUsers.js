import { useState } from 'react'

/**
 * Custom Hook for fetching random users from API
 * Handles loading, error, and data states
 * Fetches both featured user and all users
 */
function useFetchUsers() {
  const [users, setUsers] = useState([])
  const [featuredUser, setFeaturedUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [pagination, setPagination] = useState(null)

  const fetchUsers = async (page = 1) => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch(
        `https://api.freeapi.app/api/v1/public/randomusers?page=${page}&limit=10`
      )
      
      if (!response.ok) {
        throw new Error('Failed to fetch users')
      }
      
      const result = await response.json()
      
      console.log('API Response:', result) // Debug ke liye
      
      if (result.success && result.data) {
        const allUsers = result.data.data // Array of users
        
        // Pick random user as featured (random from the list)
        if (allUsers.length > 0) {
          const randomIndex = Math.floor(Math.random() * allUsers.length)
          setFeaturedUser(allUsers[randomIndex])
        }
        
        setUsers(allUsers) // All users for grid
        setPagination({
          currentPage: result.data.page,
          totalPages: result.data.totalPages,
          hasNextPage: result.data.nextPage,
          hasPreviousPage: result.data.previousPage,
          limit: result.data.limit,
          totalItems: result.data.currentPageItems
        })
      } else {
        throw new Error('Invalid data format')
      }
    } catch (err) {
      console.error('Fetch Error:', err)
      setError(err.message || 'Network error. Please try again!')
      setUsers([])
      setFeaturedUser(null)
    } finally {
      setLoading(false)
    }
  }

  return { users, featuredUser, loading, error, pagination, fetchUsers }
}

export default useFetchUsers
