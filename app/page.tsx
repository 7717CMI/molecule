'use client'

import { useEffect, useState } from 'react'
import { useDashboardStore } from '@/lib/store'
import { createMockData } from '@/lib/mock-data'
import CustomerIntelligenceDatabase from '@/components/charts/CustomerIntelligenceDatabase'
import { ChartGroupSelector } from '@/components/filters/ChartGroupSelector'
import { Footer } from '@/components/Footer'
import Image from 'next/image'
import { User } from 'lucide-react'

export default function DashboardPage() {
  const { setData, setLoading, setError, data, isLoading, error, dashboardName } = useDashboardStore()
  const [mounted, setMounted] = useState(false)
  const [hasCheckedStore, setHasCheckedStore] = useState(false)

  useEffect(() => {
    setMounted(true)

    // Check if data already exists in store (from dashboard builder)
    const storeState = useDashboardStore.getState()
    const existingData = storeState.data

    if (existingData && !hasCheckedStore) {
      // Data already exists from dashboard builder, don't reload
      console.log('✅ Using existing data from store (from Dashboard Builder)')
      setHasCheckedStore(true)
      setLoading(false)
      // Load default filters for existing data
      const { loadDefaultFilters } = useDashboardStore.getState()
      loadDefaultFilters()
      return
    }

    // Only load from API if we haven't checked the store yet and no data exists
    if (hasCheckedStore) {
      return
    }

    setHasCheckedStore(true)

    // Load data from API only if no data exists in store
    async function loadData() {
      try {
        setLoading(true)

        // Fetch data from API with default paths
        const response = await fetch('/api/process-data?valuePath=data/value.json&volumePath=data/volume.json&segmentationPath=data/segmentation_analysis.json')

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          const errorMessage = errorData.error || errorData.details || `Failed to load data: ${response.statusText}`
          const debugInfo = errorData.debug ? `\nDebug: ${JSON.stringify(errorData.debug, null, 2)}` : ''
          throw new Error(`${errorMessage}${debugInfo}`)
        }

        const data = await response.json()
        setData(data) // This will automatically set default filters via store

        // Explicitly load default filters (redundant but ensures it happens)
        const { loadDefaultFilters } = useDashboardStore.getState()
        loadDefaultFilters()
      } catch (err) {
        console.error('Error loading data:', err)
        const errorMessage = err instanceof Error ? err.message : 'An error occurred'
        console.error('Full error details:', {
          message: errorMessage,
          error: err
        })
        // Fallback to mock data if API fails
        console.warn('Falling back to mock data')
        const mockData = createMockData()
        setData(mockData)
        setError(`${errorMessage}. Using mock data.`)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [setData, setLoading, setError, hasCheckedStore])

  if (!mounted) {
    return null
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-lg text-black">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center max-w-md">
          <div className="text-red-600 text-2xl font-semibold mb-3">Error</div>
          <p className="text-black mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Reload Page
          </button>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <p className="text-black">No data available</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Main Content */}
      <div className="container mx-auto px-6 py-6 flex-1">
        {/* Header with Logo */}
        <div className="mb-6 flex items-center justify-between gap-4">
          {/* Logo on the left */}
          <div className="flex-shrink-0">
            <Image
              src="/logo.png"
              alt="Coherent Market Insights Logo"
              width={150}
              height={60}
              className="h-auto w-auto max-w-[150px]"
              priority
            />
          </div>

          {/* Centered Title and Subtitle */}
          <div className="flex-1 flex justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-black mb-1">
                Coherent Dashboard
              </h1>
              <h2 className="text-sm text-black">
                {dashboardName || 'Molecule Partnership Intelligence Database'}
              </h2>
            </div>
          </div>

          {/* Empty div for balance */}
          <div className="flex-shrink-0 w-[150px]"></div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <aside className="col-span-12 lg:col-span-2">
            <div className="sticky top-6">
              <ChartGroupSelector />
            </div>
          </aside>

          {/* Main Content */}
          <main className="col-span-12 lg:col-span-10">
            <div className="bg-white rounded-lg shadow">
              {/* Tab Navigation */}
              <div className="border-b border-gray-200">
                <div className="flex items-center">
                  <nav className="flex items-center -mb-px">
                    {/* Partner Identification Tab */}
                    <button className="px-4 py-3 text-sm font-medium border-b-2 border-blue-500 text-blue-600 flex items-center gap-2 ml-4">
                      <User className="h-4 w-4" />
                      Partner Identification &amp; Tie-Up Shortlisting
                    </button>
                  </nav>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <CustomerIntelligenceDatabase />
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}
