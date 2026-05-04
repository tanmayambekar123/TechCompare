'use client'

import { useState } from 'react'
import FilterSidebar from './FilterSidebar'

interface FilterGroup {
  id: string
  label: string
  type: 'checkbox' | 'range'
  options?: { value: string; label: string; count?: number }[]
  min?: number
  max?: number
  step?: number
  unit?: string
}

interface FilterSidebarWrapperProps {
  filters: FilterGroup[]
}

export default function FilterSidebarWrapper({ filters }: FilterSidebarWrapperProps) {
  const [activeFilters, setActiveFilters] = useState<Record<string, string[] | [number, number]>>({})

  const handleChange = (filterId: string, value: string[] | [number, number]) => {
    setActiveFilters((prev) => ({ ...prev, [filterId]: value }))
  }

  const handleReset = () => setActiveFilters({})

  return (
    <FilterSidebar
      filters={filters}
      activeFilters={activeFilters}
      onChange={handleChange}
      onReset={handleReset}
    />
  )
}
