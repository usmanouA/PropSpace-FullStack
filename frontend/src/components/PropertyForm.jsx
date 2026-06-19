import React, { useState, useEffect } from 'react'

const propertyTypes = ['Apartment', 'House', 'Studio']

export default function PropertyForm({ initialData = null, onSave, onCancel, isSaving }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [city, setCity] = useState('')
  const [country, setCountry] = useState('')
  const [propertyType, setPropertyType] = useState(propertyTypes[0])
  const [imageUrls, setImageUrls] = useState('')
  const [validationError, setValidationError] = useState('')

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '')
      setDescription(initialData.description || '')
      setPrice(initialData.price ?? '')
      setCity(initialData.city || '')
      setCountry(initialData.country || '')
      setPropertyType(initialData.propertyType || propertyTypes[0])
      setImageUrls((initialData.imageUrls ?? initialData.images ?? []).join ? (initialData.imageUrls ?? initialData.images).join(', ') : '')
    } else {
      setTitle('')
      setDescription('')
      setPrice('')
      setCity('')
      setCountry('')
      setPropertyType(propertyTypes[0])
      setImageUrls('')
    }
  }, [initialData])

  const handleSubmit = (event) => {
    event.preventDefault()
    setValidationError('')

    if (!title.trim() || !description.trim() || !price.toString().trim() || !city.trim() || !country.trim() || !propertyType.trim()) {
      setValidationError('Title, description, price, city, country, and property type are required.')
      return
    }

    const parsedPrice = Number(price)
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      setValidationError('Price must be a valid non-negative number.')
      return
    }

    const payload = {
      title: title.trim(),
      description: description.trim(),
      price: parsedPrice,
      city: city.trim(),
      country: country.trim(),
      propertyType: propertyType.trim(),
      imageUrls: imageUrls
        .split(',')
        .map((url) => url.trim())
        .filter(Boolean)
    }

    onSave(payload)
  }

  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body">
        <h5 className="card-title">{initialData ? 'Edit Property' : 'Create Property'}</h5>
        {validationError && <div className="alert alert-danger">{validationError}</div>}
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-12">
              <label className="form-label">Title</label>
              <input type="text" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>

            <div className="col-12">
              <label className="form-label">Description</label>
              <textarea className="form-control" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
            </div>

            <div className="col-md-4">
              <label className="form-label">Price</label>
              <input type="number" className="form-control" value={price} onChange={(e) => setPrice(e.target.value)} min="0" />
            </div>

            <div className="col-md-4">
              <label className="form-label">City</label>
              <input type="text" className="form-control" value={city} onChange={(e) => setCity(e.target.value)} />
            </div>

            <div className="col-md-4">
              <label className="form-label">Country</label>
              <input type="text" className="form-control" value={country} onChange={(e) => setCountry(e.target.value)} />
            </div>

            <div className="col-md-6">
              <label className="form-label">Property Type</label>
              <select className="form-select" value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
                {propertyTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label">Image URLs (comma separated)</label>
              <input type="text" className="form-control" value={imageUrls} onChange={(e) => setImageUrls(e.target.value)} />
            </div>
          </div>

          <div className="mt-3 d-flex gap-2">
            <button type="submit" className="btn btn-primary" disabled={isSaving}>{isSaving ? 'Saving...' : initialData ? 'Update Property' : 'Create Property'}</button>
            {initialData && (
              <button type="button" className="btn btn-outline-secondary" onClick={onCancel} disabled={isSaving}>Cancel</button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
