import { useState, useEffect } from 'react'
import { communityService } from '../services/api'
import { Link } from 'react-router-dom'
import '../styles/pages.css'

function Home() {
  const [communities, setCommunities] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchCommunities()
  }, [search])

  const fetchCommunities = async () => {
    try {
      setLoading(true)
      const response = await communityService.getCommunities({
        search,
        limit: 50,
      })
      setCommunities(response.data.communities)
    } catch (error) {
      console.error('Failed to fetch communities', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page home-page">
      <div className="page-header">
        <h1>Discover Authentic Communities</h1>
        <p>No algorithms. No follower counts. Just real connection.</p>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search communities..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="loading">Loading communities...</div>
      ) : (
        <div className="communities-grid">
          {communities.map((community) => (
            <Link
              key={community._id}
              to={`/community/${community.slug}`}
              className="community-card"
            >
              {community.coverImage && (
                <img src={community.coverImage} alt={community.name} />
              )}
              <div className="community-info">
                <h3>{community.name}</h3>
                <p className="category">{community.category}</p>
                <p className="description">{community.description}</p>
                <span className="member-count">
                  {community.members.length} members
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default Home
