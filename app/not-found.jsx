import React from 'react'
import Link from 'next/link'
const NotFound = () => {
  return (
 <div className="bg-gray-900 absolute top-1/2 left-[60%] -translate-x-1/2 -translate-y-1/2 w-sm h-48 rounded-lg py-2 ">
<div className="text-white px-2 font-semibold  py-4">
       <h1 className="text-6xl font-semibold text-center text-white">404</h1>
       
        </div>
        <div><h3 className="text-2xl text-center text-white font-semibold">Page Not Found</h3></div>
        <div className="flex justify-center py-2  items-center">
          <Link href={"/"} className="bg-blue-500 text-white rounded-lg px-3 py-2 mx-auto ">Go Back to Home Page</Link>
      
    </div>
    </div>
  )
}

export default NotFound
