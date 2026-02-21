import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { communityService, postService, commentService } from '../services/api'
import useAuthStore from '../store/authStore'
import '../styles/pages.css'

function CommunityDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const [community, setCommunity] = useState(null)
  const [posts, setPosts] = useState([])
  const [isMember, setIsMember] = useState(false)
  const [newPostContent, setNewPostContent] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCommunity()
    fetchPosts()
  }, [slug])

  const fetchCommunity = async () => {
    try {
      const response = await communityService.getCommunity(slug)
      setCommunity(response.data.community)
      if (user) {
        setIsMember(response.data.community.members.some(m => m._id === user.id))
      }
    } catch (error) {
      console.error('Failed to fetch community', error)
      navigate('/')
    }
  }

  const fetchPosts = async () => {
    try {
      setLoading(true)
      const communityId = slug // Will be replaced once community loads
      // Fetch with slug parameter converted to ID
    } catch (error) {
      console.error('Failed to fetch posts', error)
    } finally {
      setLoading(false)
    }
  }

  const handleJoin = async () => {
    if (!user) {
      navigate('/login')
      return
    }

    try {
      await communityService.joinCommunity(community._id)
      setIsMember(true)
      fetchCommunity()
    } catch (error) {
      console.error('Failed to join community', error)
    }
  }

  const handlePostSubmit = async (e) => {
    e.preventDefault()
    if (!newPostContent.trim()) return

    try {
      await postService.createPost({
        content: newPostContent,
        communityId: community._id,
      })
      setNewPostContent('')
      fetchPosts()
    } catch (error) {
      console.error('Failed to create post', error)
    }
  }

  if (!community) {
    return <div className="page">Loading...</div>
  }

  return (
    <div className="page community-detail">
      {community.coverImage && (
        <div className="community-cover" style={{ backgroundImage: `url(${community.coverImage})` }} />
      )}

      <div className="community-header">
        <div className="community-title">
          <h1>{community.name}</h1>
          <p className="category">{community.category}</p>
        </div>

        {isMember ? (
          <button className="btn-secondary">Joined</button>
        ) : (
          <button className="btn-primary" onClick={handleJoin}>
            Join Community
          </button>
        )}
      </div>

      <div className="community-description">
        <p>{community.description}</p>
        <span className="member-count">{community.members.length} members</span>
      </div>

      {isMember && (
        <div className="post-composer">
          <form onSubmit={handlePostSubmit}>
            <textarea
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              placeholder="Share something with the community..."
              rows="3"
            ></textarea>
            <button type="submit">Post</button>
          </form>
        </div>
      )}

      <div className="posts-container">
        {loading ? (
          <p>Loading posts...</p>
        ) : posts.length > 0 ? (
          posts.map((post) => (
            <div key={post._id} className="post">
              <div className="post-header">
                <strong>{post.author?.displayName || 'User'}</strong>
                <small>@{post.author?.username}</small>
              </div>
              <p className="post-content">{post.content}</p>
              <div className="post-actions">
                <button>❤️ {post.likes.length}</button>
                <button>💬 {post.comments.length}</button>
              </div>
            </div>
          ))
        ) : (
          <p>No posts yet. Be the first to share!</p>
        )}
      </div>
    </div>
  )
}

export default CommunityDetail
