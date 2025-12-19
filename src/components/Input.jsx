import React from 'react'

export default function Input({ label, ...props }) {
  return (
    <label className="block mb-4">
      <div className="text-sm mb-1 text-gray-300">{label}</div>
      <input
        className={`w-full rounded px-3 py-2 bg-black bg-opacity-60 text-white border border-gray-700 focus:outline-none`}
        {...props}
      />
    </label>
  )
}