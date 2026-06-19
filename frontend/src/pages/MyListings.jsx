import React, { useEffect, useState, useCallback } from 'react'
import PropertyCard from '../components/PropertyCard'
import PropertyForm from '../components/PropertyForm'
import api from '../services/api'

export default function MyListings() {
  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [selectedProperty, setSelectedProperty] = useState(null)
  const [saving, setSaving] = useState(false)

  const loadListings = useCallback(async () => {
    setError('')
    setSuccessMessage('')
    setLoading(true)

    try {
      const response = await api.get('/properties/my-listings')
      const data = response.data?.properties ?? response.data ?? []
      setListings(Array.isArray(data) ? data : [])
    } catch (err) {
      setError('Error loading listings')
      setListings([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadListings()
  }, [loadListings])

  const handleSaveProperty = async (propertyData) => {
    setError('')
    setSuccessMessage('')
    setSaving(true)

    try {
      if (selectedProperty) {
        await api.put(`/properties/${selectedProperty.id ?? selectedProperty._id}`, propertyData)
        setSuccessMessage('Property updated successfully.')
      } else {
        await api.post('/properties', propertyData)
        setSuccessMessage('Property created successfully.')
      }
      setSelectedProperty(null)
      loadListings()
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Unable to save property.'
      setError(message)
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (property) => {
    setSelectedProperty(property)
    setSuccessMessage('')
    setError('')
  }

  const handleCancelEdit = () => {
    setSelectedProperty(null)
    setError('')
    setSuccessMessage('')
  }

  const handleDelete = async (property) => {
    setError('')
    setSuccessMessage('')
    setSaving(true)

    try {
      await api.delete(`/properties/${property.id ?? property._id}`)
      setSuccessMessage('Property deleted successfully.')
      loadListings()
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Unable to delete property.'
      setError(message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="container py-4">
      <div className="d-flex flex-column flex-md-row gap-4">
        <div className="col-12 col-md-5">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <h1 className="h4 mb-0">My Listings</h1>
            {selectedProperty && <span className="badge bg-info text-dark">Editing</span>}
          </div>
          <PropertyForm
            key={selectedProperty?.id ?? selectedProperty?._id ?? 'new'}
            initialData={selectedProperty}
            onSave={handleSaveProperty}
            onCancel={handleCancelEdit}
            isSaving={saving}
          />
          {error && <div className="alert alert-danger">{error}</div>}
          {successMessage && <div className="alert alert-success">{successMessage}</div>}
        </div>

        <div className="col-12 col-md-7">
          <div className="mb-3">
            <h2 className="h5">Your Listings</h2>
            <p className="text-muted mb-0">Edit or delete any property from your portfolio.</p>
          </div>

          {loading && <div className="alert alert-info">Loading listings...</div>}
          {!loading && error && <div className="alert alert-danger">Error loading listings</div>}
          {!loading && !error && listings.length === 0 && <div className="alert alert-warning">No listings found</div>}

          {!loading && !error && listings.length > 0 && (
            <div className="row row-cols-1 g-4">
              {listings.map((property) => (
                <div key={property.id ?? property._id} className="col">
                  <div className="card shadow-sm border-0 h-100">
                    <div className="card-body">
                      <PropertyCard property={property} />
                    </div>
                    <div className="card-footer bg-white border-0 d-flex gap-2 flex-wrap">
                      <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => handleEdit(property)}>
                        Edit
                      </button>
                      <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(property)} disabled={saving}>
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
