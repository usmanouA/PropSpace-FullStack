import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [listingCount, setListingCount] = useState(0)

  useEffect(() => {
    const loadListings = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await api.get('/properties/my-listings')
        const data = response.data?.properties ?? response.data ?? []
        setListingCount(Array.isArray(data) ? data.length : 0)
      } catch (err) {
        setError('Error loading listings count')
      } finally {
        setLoading(false)
      }
    }

    loadListings()
  }, [])

  return (
    <div className="container py-4">
      <div className="d-flex flex-column flex-md-row align-items-start justify-content-between mb-4 gap-3">
        <div>
          <h1 className="mb-1">Dashboard</h1>
          <p className="text-muted mb-0">Welcome back, {user?.username || 'User'}.</p>
        </div>
      </div>

      {loading && <div className="alert alert-info">Loading dashboard...</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && (
        <div className="row g-4">
          <div className="col-12 col-lg-6">
            <div className="card shadow-sm h-100 border-0">
              <div className="card-body">
                <h2 className="h5">Your activity</h2>
                <p className="display-6 fw-bold mb-2">{listingCount}</p>
                <p className="text-muted mb-0">Total property listings you currently manage.</p>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="row g-3">
              <div className="col-12">
                <button className="btn btn-primary w-100" type="button" onClick={() => navigate('/my-listings')}>
                  Manage My Listings
                </button>
              </div>
              <div className="col-12">
                <button className="btn btn-outline-secondary w-100" type="button" onClick={() => navigate('/profile')}>
                  Update Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
