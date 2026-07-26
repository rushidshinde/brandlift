import React from 'react'
import { Spinner } from '@/components/ui/spinner'

export function Loader() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white/90 backdrop-blur-xl">
      <Spinner className="h-10 w-10 text-neutral-400" />
    </div>
  )
}

export default Loader
