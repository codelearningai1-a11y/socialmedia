import axios from 'axios'

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE,
})

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth routes
export const authService = {
  register: (data) => api.post('/users/register', data),
  login: (data) => api.post('/users/login', data),
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
}

// Community routes
export const communityService = {
  createCommunity: (data) => api.post('/communities', data),
  getCommunities: (params) => api.get('/communities', { params }),
  getCommunity: (slug) => api.get(`/communities/${slug}`),
  updateCommunity: (id, data) => api.put(`/communities/${id}`, data),
  joinCommunity: (id) => api.post(`/communities/${id}/join`),
  leaveCommunity: (id) => api.post(`/communities/${id}/leave`),
}

// Post routes
export const postService = {
  createPost: (data) => api.post('/posts', data),
  getPost: (id) => api.get(`/posts/${id}`),
  getCommunityPosts: (communityId, params) => 
    api.get(`/posts/community/${communityId}`, { params }),
  updatePost: (id, data) => api.put(`/posts/${id}`, data),
  deletePost: (id) => api.delete(`/posts/${id}`),
  likePost: (id) => api.post(`/posts/${id}/like`),
  unlikePost: (id) => api.post(`/posts/${id}/unlike`),
}

// Comment routes
export const commentService = {
  createComment: (data) => api.post('/comments', data),
  getComments: (postId, params) => 
    api.get(`/comments/post/${postId}`, { params }),
  updateComment: (id, data) => api.put(`/comments/${id}`, data),
  deleteComment: (id) => api.delete(`/comments/${id}`),
  likeComment: (id) => api.post(`/comments/${id}/like`),
  unlikeComment: (id) => api.post(`/comments/${id}/unlike`),
}

export default api
