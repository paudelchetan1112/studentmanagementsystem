import Link from 'next/link'
import React from 'react'

const Page = () => {
  return (
   <div className="  z-50 px-6 py-6">
  {/* Dashboard grid */}
  
    {/* Card 1 */}
    <div className=" flex space-y-2 ">
       <Link className="bg-blue-500 rounded-lg text-white hover:bg-blue-600 px-2 py-1 " href={"/student/addnewstudent"}>Add New Student</Link>

    </div>

   
    </div>


  )
}

export default Page
