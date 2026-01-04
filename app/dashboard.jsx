import React from 'react'

const Dashboard = () => {
  return (
  <div className=" min-h-full z-50 px-6 py-6">
  {/* Dashboard grid */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {/* Card 1 */}
    <div className="bg-blue-600 space-y-2 px-4 py-6 rounded-lg shadow-md">
      <h1 className="text-lg font-semibold text-white text-center">Total Students</h1>
      <h1 className="text-3xl font-bold text-white text-center">987</h1>
    </div>

    {/* Card 2 */}
    <div className="bg-green-600 space-y-2 px-4 py-6 rounded-lg shadow-md">
      <h1 className="text-lg font-semibold text-white text-center">Total Faculty</h1>
      <h1 className="text-3xl font-bold text-white text-center">25</h1>
    </div>

    {/* Card 3 */}
    <div className="bg-purple-600 space-y-2 px-4 py-6 rounded-lg shadow-md">
      <h1 className="text-lg font-semibold text-white text-center">Academic Years</h1>
      <h1 className="text-3xl font-bold text-white text-center">5</h1>
    </div>
  </div>
</div>

            


  )
}

export default Dashboard
