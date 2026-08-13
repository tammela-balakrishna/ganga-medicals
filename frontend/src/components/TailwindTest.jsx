import React from 'react'

export default function TailwindTest(){
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="p-8 bg-white rounded-lg shadow-lg text-center">
        <h1 className="text-3xl font-bold text-blue-600 mb-4">Tailwind Test</h1>
        <p className="text-gray-700">If you see this styled box, Tailwind is working.</p>
        <button className="mt-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Test Button</button>
      </div>
    </div>
  )
}
