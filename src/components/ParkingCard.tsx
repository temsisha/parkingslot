'use client'

import { ParkingLocation, getAvailabilityStatus, STATUS_CONFIG, TYPE_CONFIG } from '@/lib/types'

export default function ParkingCard({ location }: { location: ParkingLocation }) {
  const status = getAvailabilityStatus(location.free_spaces)
  const statusCfg = STATUS_CONFIG[status]
  const typeCfg = TYPE_CONFIG[location.type]

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-3">
        <span
          className="text-xs font-medium px-2.5 py-1 rounded-full"
          style={{ color: typeCfg.color, backgroundColor: typeCfg.bg }}
        >
          {typeCfg.label}
        </span>
        <span
          className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full"
          style={{ color: statusCfg.color, backgroundColor: statusCfg.bg }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: statusCfg.dot }}
          />
          {statusCfg.label}
        </span>
      </div>

      <h2 className="text-[17px] font-semibold text-gray-900 mb-4 leading-tight">
        {location.name}
      </h2>

      <div className="flex items-baseline gap-2">
        <span
          className="text-4xl font-bold tabular-nums"
          style={{ color: statusCfg.dot }}
        >
          {location.free_spaces}
        </span>
        <span className="text-sm text-gray-400 font-light">slobodnih mesta</span>
      </div>
    </div>
  )
}
