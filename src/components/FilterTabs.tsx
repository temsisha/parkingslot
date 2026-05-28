'use client'

import { FilterType } from '@/lib/types'

const TABS: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'Sve' },
  { value: 'garage', label: 'Garaže' },
  { value: 'parking_lot', label: 'Parkirališta' },
]

interface Props {
  filter: FilterType
  onChange: (f: FilterType) => void
  counts: Record<FilterType, number>
}

export default function FilterTabs({ filter, onChange, counts }: Props) {
  return (
    <div className="flex gap-2">
      {TABS.map((tab) => {
        const active = filter === tab.value
        return (
          <button
            key={tab.value}
            onClick={() => onChange(tab.value)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              active
                ? 'bg-gray-900 text-white shadow-sm'
                : 'bg-white text-gray-500 border border-gray-200 hover:border-gray-300'
            }`}
          >
            {tab.label}
            <span
              className={`text-xs tabular-nums ${
                active ? 'text-gray-300' : 'text-gray-400'
              }`}
            >
              {counts[tab.value]}
            </span>
          </button>
        )
      })}
    </div>
  )
}
