'use client'

import dynamic from 'next/dynamic'

const RadarChart = dynamic(() => import('@/components/three/RadarChart'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-80 glass rounded-2xl flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
    </div>
  ),
})

export default RadarChart
