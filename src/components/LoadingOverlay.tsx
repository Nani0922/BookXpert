import React from 'react'

export default function LoadingOverlay({ message = 'Please wait while loading...' }: { message?: string }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg flex items-center gap-4">
        <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
        <div className="text-slate-700 font-medium">{message}</div>
      </div>
    </div>
  )
}
