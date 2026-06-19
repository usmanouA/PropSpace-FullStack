import React, { useState } from 'react'

export default function FilterSidebar({ onApplyFilters }) {
  const [city, setCity] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    onApplyFilters({
      city: city.trim(),
      minPrice: minPrice.trim(),
      maxPrice: maxPrice.trim()
    })
  }

  return (
    <aside className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title">Filters</h5>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">City</label>
            <input
              type="text"
              className="form-control"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Min Price</label>
            <input
              type="number"
              className="form-control"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="Minimum price"
              min="0"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Max Price</label>
            <input
              type="number"
              className="form-control"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Maximum price"
              min="0"
            />
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-primary">Search</button>
          </div>
        </form>
      </div>
    </aside>
  )
}
