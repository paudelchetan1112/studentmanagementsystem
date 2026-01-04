import React from 'react'
import { sidepanel } from './sidelayout'

export const Header = ({active}) => {
    const heading=sidepanel[active]
    console.log(heading)
  return (
    <div className="w-full sticky top-0 z-50 backdrop-blur-2xl shadow-md  shadow-gray-300 text-left py-3 px-6 text-2xl text-black font-semibold">
{(heading)?heading.text:"Student Management System"}
    </div>
  )
}


