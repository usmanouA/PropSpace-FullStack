import React from 'react'

export default function PropertyCard({ property }) {
  const imageUrl = property?.images?.[0] || property?.image || ''

  return (
    <div className="card h-100 shadow-sm">
      {imageUrl && (
        <div className="ratio ratio-4x3 overflow-hidden">
          <img src={imageUrl} className="card-img-top" alt={property?.title || 'Property image'} />
        </div>
      )}
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{property?.title || 'Property Title'}</h5>
        <p className="text-muted mb-2">{property?.city || 'City'}, {property?.country || 'Country'}</p>
        <div className="mt-auto d-flex justify-content-between align-items-center gap-2 flex-wrap">
          <span className="fs-5 fw-bold">{property?.price ? `$${property.price}` : 'Price unavailable'}</span>
          <span className="badge bg-secondary">{property?.propertyType || 'Unknown'}</span>
        </div>
      </div>
    </div>
  )
}
