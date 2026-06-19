import React, { useEffect, useState } from 'react'
import PropertyCard from '../components/PropertyCard'
import FilterSidebar from '../components/FilterSidebar'
import api from '../services/api'

export default function Home() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState({ city: '', minPrice: '', maxPrice: '' })

  useEffect(() => {
    const fetchProperties = async () => {
      setError('')
      setLoading(true)

      try {
        const params = {}
        if (filters.city) params.city = filters.city
        if (filters.minPrice) params.minPrice = filters.minPrice
        if (filters.maxPrice) params.maxPrice = filters.maxPrice

        const response = await api.get('/properties', { params })
        const data = response.data?.properties ?? response.data ?? []
        setProperties(Array.isArray(data) ? data : [])
      } catch (err) {
        setError('Error loading properties')
      } finally {
        setLoading(false)
      }
    }

    fetchProperties()
  }, [filters])

  const handleApplyFilters = (nextFilters) => {
    setFilters(nextFilters)
  }

  return (
    <div>
      <div className="py-4 mb-4 bg-light rounded-3">
        <div className="container">
          <div className="row align-items-center">
            <div className="col">
              <h1 className="mb-0">Discover Properties</h1>
              <p className="text-muted mb-0">Find your next home with PropSpace</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <aside className="col-md-4 col-lg-3 mb-4">
          <FilterSidebar onApplyFilters={handleApplyFilters} />
        </aside>

        <section className="col-md-8 col-lg-9">
          {loading && <div className="alert alert-info">Loading properties...</div>}
          {error && <div className="alert alert-danger">{error}</div>}

          {!loading && !error && properties.length === 0 && <div className="alert alert-warning">No properties found</div>}

          {!loading && !error && properties.length > 0 && (
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-2 row-cols-lg-3 g-4">
              {properties.map((property) => (
                <div key={property.id ?? property._id ?? property.title} className="col">
                  <PropertyCard property={property} />
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
