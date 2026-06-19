import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user, login } = useAuth()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [username, setUsername] = useState('')
  const [phone, setPhone] = useState('')
  const [avatar, setAvatar] = useState('')
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [passwordLoading, setPasswordLoading] = useState(false)
  const [passwordMessage, setPasswordMessage] = useState('')

  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await api.get('/users/profile')
        const data = response.data
        setProfile(data)
        setUsername(data.username || '')
        setPhone(data.phone || '')
        setAvatar(data.avatar || '')
      } catch (err) {
        setError('Error loading profile')
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [])

  const handleProfileUpdate = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    try {
      const response = await api.put('/users/profile', {
        username: username.trim(),
        phone: phone.trim(),
        avatar: avatar.trim()
      })
      setSuccess(response.data.message || 'Profile updated successfully.')
      const updatedData = response.data.user ?? response.data
      if (updatedData) {
        setProfile(updatedData)
        login({ ...user, ...updatedData }, localStorage.getItem('token'))
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error updating profile')
    }
  }

  const handleChangePassword = async (event) => {
    event.preventDefault()
    setPasswordMessage('')
    setError('')
    setPasswordLoading(true)

    try {
      const response = await api.put('/users/change-password', {
        oldPassword,
        newPassword
      })
      setPasswordMessage(response.data.message || 'Password changed successfully.')
      setOldPassword('')
      setNewPassword('')
    } catch (err) {
      setError(err.response?.data?.message || 'Error changing password')
    } finally {
      setPasswordLoading(false)
    }
  }

  if (loading) return <div className="container py-5"><div className="alert alert-info">Loading profile...</div></div>

  return (
    <div className="container py-4">
      <div className="d-flex flex-column flex-md-row align-items-start justify-content-between mb-4 gap-3">
        <div>
          <h1 className="mb-1">Profile</h1>
          <p className="text-muted mb-0">Update your account details and manage your password.</p>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {profile && (
        <div className="row g-4">
          <div className="col-12 col-lg-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h2 className="h5 mb-3">Profile Info</h2>
                {success && <div className="alert alert-success">{success}</div>}
                <form onSubmit={handleProfileUpdate} className="row g-3">
                  <div className="col-12">
                    <label className="form-label">Username</label>
                    <input type="text" className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Email</label>
                    <input type="text" className="form-control" value={profile.email || ''} disabled />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Phone</label>
                    <input type="text" className="form-control" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Avatar URL</label>
                    <input type="text" className="form-control" value={avatar} onChange={(e) => setAvatar(e.target.value)} />
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-primary">Update Profile</button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h2 className="h5 mb-3">Change Password</h2>
                <form onSubmit={handleChangePassword} className="row g-3">
                  <div className="col-12">
                    <label className="form-label">Old Password</label>
                    <input type="password" className="form-control" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} />
                  </div>
                  <div className="col-12">
                    <label className="form-label">New Password</label>
                    <input type="password" className="form-control" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-outline-primary" disabled={passwordLoading}>
                      {passwordLoading ? 'Saving...' : 'Change Password'}
                    </button>
                  </div>
                </form>

                {passwordMessage && <div className="alert alert-success mt-4">{passwordMessage}</div>}
              </div>
            </div>

            {avatar && (
              <div className="card shadow-sm border-0 mt-4">
                <div className="card-body text-center">
                  <h2 className="h6 mb-3">Avatar Preview</h2>
                  <img src={avatar} alt="Avatar" className="rounded-circle img-fluid" style={{ maxWidth: 140, aspectRatio: '1 / 1', objectFit: 'cover' }} />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
