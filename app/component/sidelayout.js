"use client"

import React from "react";
import { AiFillDashboard } from "react-icons/ai";
  import { FaUserGroup } from "react-icons/fa6";
  import { LuLogOut, LuNotebook } from "react-icons/lu";
  import { FaRegCalendar } from "react-icons/fa";
  import { BsCalendar, BsLayers } from "react-icons/bs";
  import { IoSettingsOutline } from "react-icons/io5";
  import { IoLogOutOutline } from "react-icons/io5";
  import { useState } from "react";
import Link from "next/link";

export const sidepanel=[
    {
      text:"Dashboard", 
      icon:<AiFillDashboard/>,
      path:'/'
      


    }, 
      {
      text:"Student", 
      icon:<FaUserGroup/>,
      path:'/student'


    }, 
      {
      text:"Faculty", 
      icon:<LuNotebook/>, 
      path:'/faculty'


    }, 
    {
      text:"Academic Year", 
      icon:<BsCalendar/>, 
      path:'/academicyear'

    }, 
  {
    text:"Semester", 
    icon:<BsLayers/>, 
    path:'/semester'
  }, 
  {
    text:"Setting", 
    icon:<IoSettingsOutline/>, 
    path:'/setting'
  }, 
  {
text:"Logout", 
icon:<LuLogOut/>, 
path:'/logout'
  }
    


  ]

export const SideLayout = ({active, setActive}) => {




  return (
    <div className="bg-gray-800 h-screen  flex flex-col shadow-md">
      {/* Header */}
      <div className= " py-4 px-3">
        <h1 className="text-3xl text-center text-gray-100 font-semibold">
          SMS ADMIN
        </h1>
      </div>

   
      <nav className="mt-2 flex-1">
        <ul className="space-y-2">
          {
            sidepanel.map((sidepanel, index)=>{
              return (
 <Link key={index} onClick={()=>setActive(index)} href={sidepanel.path} className={`list-none mx-2 text-lg   px-6 py-2 rounded-sm hover:bg-gray-600 cursor-pointer text-white  shadow-md shadow-gray-600 hover:text-yellow-200 flex gap-2 items-center ${active===index?"bg-gray-500 text-yellow-200":"bg-gray-700"}`}><li className="flex items-center gap-2 "  >
            {sidepanel.icon}
          {sidepanel.text}
          </li></Link>)
            })
          }
        
           
        
         
        </ul>
      </nav>
    </div>
  );
};