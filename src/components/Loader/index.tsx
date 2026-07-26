import React from 'react'
import { Spinner } from '@/components/ui/spinner'

export function Loader() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#0D1B2A]">
      <Spinner className="h-10 w-10 text-slate-200" />
    </div>
  )
}

export default Loader
