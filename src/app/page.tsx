'use client'

import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import { ParkingLocation, FilterType } from '@/lib/types'
import ParkingCard from '@/components/ParkingCard'
import FilterTabs from '@/components/FilterTabs'

const REFRESH_INTERVAL_MS = 5 * 60 * 1000

function formatLastUpdated(date: Date, now: Date): string {
  const diffMs = now.getTime() - date.getTime()
  const diffMin = Math.floor(diffMs / 60000)
  if (diffMin < 1) return 'upravo sada'
  if (diffMin === 1) return 'pre 1 min'
  if (diffMin < 60) return `pre ${diffMin} min`
  return date.toLocaleTimeString('sr', { hour: '2-digit', minute: '2-digit' })
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 animate-pulse">
      <div className="flex justify-between mb-3">
        <div className="h-6 w-20 bg-gray-100 rounded-full" />
        <div className="h-6 w-24 bg-gray-100 rounded-full" />
      </div>
      <div className="h-5 w-36 bg-gray-100 rounded mb-4" />
      <div className="h-10 w-16 bg-gray-100 rounded" />
    </div>
  )
}

export default function Home() {
  const [locations, setLocations] = useState<ParkingLocation[]>([])
  const [filter, setFilter] = useState<FilterType>('all')
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [now, setNow] = useState(new Date())

  const fetchData = useCallback(async () => {
    const { data, error } = await supabase
      .from('parking_locations')
      .select('*')
      .order('type')
      .order('name')

    if (!error && data && data.length > 0) {
      setLocations(data)
      const latestTs = data.reduce((max, loc) =>
        loc.updated_at > max ? loc.updated_at : max, data[0].updated_at
      )
      setLastUpdated(new Date(latestTs))
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchData()
    // Fallback poll in case Realtime connection drops
    const refresh = setInterval(fetchData, REFRESH_INTERVAL_MS)
    return () => clearInterval(refresh)
  }, [fetchData])

  // Realtime — re-fetch immediately when cron job updates the table
  useEffect(() => {
    const channel = supabase
      .channel('parking-realtime')
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'parking_locations' },
        () => fetchData()
      )
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [fetchData])

  // Update relative time display every minute
  useEffect(() => {
    const tick = setInterval(() => setNow(new Date()), 60000)
    return () => clearInterval(tick)
  }, [])

  const filtered = filter === 'all'
    ? locations
    : locations.filter((l) => l.type === filter)

  const counts: Record<FilterType, number> = {
    all: locations.length,
    garage: locations.filter((l) => l.type === 'garage').length,
    parking_lot: locations.filter((l) => l.type === 'parking_lot').length,
  }

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#F5F4F0' }}>
      <div className="max-w-md mx-auto px-4 pb-12">
        {/* Header */}
        <header className="pt-10 pb-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">
                Parking mesta
              </h1>
              <p className="text-2xl font-semibold tracking-tight" style={{ color: '#C0392B' }}>
                Beograd
              </p>
            </div>
            {lastUpdated && (
              <div className="flex items-center gap-1.5 mt-1 text-xs text-gray-400">
                <span
                  className="w-2 h-2 rounded-full bg-green-500"
                  style={{ boxShadow: '0 0 0 3px rgba(34,197,94,0.2)' }}
                />
                {formatLastUpdated(lastUpdated, now)}
              </div>
            )}
          </div>
        </header>

        {/* Filters */}
        <div className="mb-5">
          <FilterTabs filter={filter} onChange={setFilter} counts={counts} />
        </div>

        {/* Cards */}
        {loading ? (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-4xl mb-3">P</p>
            <p className="text-sm">Nema podataka</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map((location) => (
              <ParkingCard key={location.id} location={location} />
            ))}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-10 text-center text-xs text-gray-400">
          Podaci: Parking servis Beograd · osvežava se na svakih 5 min
        </footer>
      </div>
    </main>
  )
}
