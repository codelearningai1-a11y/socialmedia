import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { communityService } from '../services/api'
import useAuthStore from '../store/authStore'
import '../styles/pages.css'

const CATEGORIES = ['fashion', 'gaming', 'photography', 'music', 'art', 'tech', 'other']

function CreateCommunity() {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('other')
  const [isPrivate, setIsPrivate] = useState(false)
  const [maxMembers, setMaxMembers] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const user = useAuthStore((state) => state.user)
  const navigate = useNavigate()

  if (!user) {
    return (
      <div className="page">
        <p>Please log in first</p>
      </div>
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await communityService.createCommunity({
        name,
        description,
        category,
        isPrivate,
        maxMembers: maxMembers ? parseInt(maxMembers) : null,
      })

      navigate(`/community/${response.data.community.slug}`)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create community')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <div className="form-container">
        <h2>Create New Community</h2>
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Community Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Vintage Fashion NYC"
              required
            />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What's this community about?"
              rows="4"
              required
            ></textarea>
          </div>

          <div className="form-group">
            <label>Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>
              <input
                type="checkbox"
                checked={isPrivate}
                onChange={(e) => setIsPrivate(e.target.checked)}
              />
              Private Community
            </label>
          </div>

          <div className="form-group">
            <label>Max Members (leave blank for unlimited)</label>
            <input
              type="number"
              value={maxMembers}
              onChange={(e) => setMaxMembers(e.target.value)}
              min="1"
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Community'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default CreateCommunity
