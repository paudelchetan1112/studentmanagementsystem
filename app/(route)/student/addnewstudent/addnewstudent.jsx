"use client"

import React from 'react'
import { useState } from 'react'


const AddNewStudent = ({handleStudentData}) => {
    const [student, setStudent]=useState({
         first_name: "",
    last_name: "",
    email: "",
    faculty: "",
    academic_year: "",
    semester: "first",
    status: true,

    })   
    const [loading, setLoading]=useState(false)



     const isValid =
  student.first_name.trim() &&
  student.last_name.trim() &&
  student.email.trim() &&
  student.faculty.trim() &&
  student.academic_year.trim();





    const handleChange=(e)=>{
      const {name,value, checked, type}=e.target;
      setStudent((prev)=>({...prev, [name]:type==="checkbox"?checked:value,
     

      }))
         
    }

      const handleSubmit=async(e)=>{
        e.preventDefault();
        setLoading(true)
        try{
            const response=await fetch("/api/addstudent", {
                method:"POST", 
                headers:{"content-Type":"application/json"}, 
                body:JSON.stringify(student)
            });
            const result=response.json();
             setLoading(false);
      console.log("successfully saved to the database", result);
      setStudent({
         first_name: "",
    last_name: "",
    email: "",
    faculty: "",
    academic_year: "",
    semester: "first",
    status: true,

    })
    } catch (error) {
      console.log("error", error);
      
    }
  };

        

    
  return (
    <div className="w-full max-h-[80%]">
  {/* Header */}
  <div className="py-2 px-3 space-y-2">
    <h1 className="text-lg text-gray-900 font-semibold">Add New Student</h1>
  </div>

  {/* Form */}
  <form className="bg-gray-300 mx-auto w-[40rem] rounded-lg px-6 py-6 space-y-4 shadow-md">
    {/* First Name */}
    <div className="flex flex-col gap-2">
      <label htmlFor="first_name" className="px-2 font-semibold">First Name</label>
      <input
        type="text"
        name="first_name"
        id="first_name"
        className="focus:ring-blue-600 font-mono focus:ring-2 focus:outline-none ring-1 ring-gray-500 w-full rounded-lg bg-white px-4 py-2"
        placeholder="Enter First Name"
        required
        onChange={handleChange}
       value={student.first_name}

      />
    </div>

    {/* Last Name */}
    <div className="flex flex-col gap-2">
      <label htmlFor="last_name" className="px-2 font-semibold">Last Name</label>
      <input
        type="text"
        name="last_name"
        id="last_name"
        className="focus:ring-blue-600 font-mono focus:ring-2 focus:outline-none ring-1 ring-gray-500 w-full rounded-lg bg-white px-4 py-2"
        placeholder="Enter Last Name"
        onChange={handleChange}
        value={student.last_name}

        required
      />
    </div>

    {/* Email */}
    <div className="flex flex-col gap-2">
      <label htmlFor="email" className="px-2 font-semibold">Email</label>
      <input
        type="email"
        name="email"
        id="email"
        className="focus:ring-blue-600 font-mono focus:ring-2 focus:outline-none ring-1 ring-gray-500 w-full rounded-lg bg-white px-4 py-2"
        placeholder="Enter Student Email"
        onChange={handleChange}
        value={student.email}

        required
      />
    </div>

    {/* Faculty */}
    <div className="flex flex-col gap-2">
      <label htmlFor="faculty" className="px-2 font-semibold">Faculty</label>
      <select
        name="faculty"
        id="faculty"
        className="ring-1 ring-gray-500 rounded-lg bg-white px-4 py-2 focus:ring-2 focus:ring-blue-600"
        onChange={handleChange}
        value={student.faculty}
        required
      >
        <option value="">Select Faculty</option>
        <option value="science">Science</option>
        <option value="management">Management</option>
        <option value="arts">Arts</option>
      </select>
    </div>

    {/* Academic Year */}
    <div className="flex flex-col gap-2">
      <label htmlFor="academic_year" className="px-2 font-semibold">Academic Year</label>
      <select
        name="academic_year"
        id="academic_year"
        className="ring-1 ring-gray-500 rounded-lg bg-white px-4 py-2 focus:ring-2 focus:ring-blue-600"
        onChange={handleChange}
        value={student.academic_year}

        required
      >
        <option value="">Select Year</option>
        <option value="2025">2025</option>
        <option value="2026">2026</option>
        <option value="2027">2027</option>
      </select>
    </div>

    {/* Semester */}
    <div className="flex flex-col gap-2">
      <label htmlFor="semester" className="px-2 font-semibold">Semester</label>
      <select
        name="semester"
        id="semester"
        className="ring-1 ring-gray-500 rounded-lg bg-white px-4 py-2 focus:ring-2 focus:ring-blue-600"
        onChange={handleChange}
        value={student.semester}

      >
        <option value="first">First</option>
        <option value="second">Second</option>
        <option value="third">Third</option>
        <option value="fourth">Fourth</option>
      </select>
    </div>

    {/* Status */}
    <div className="flex items-center gap-3">
      <label htmlFor="status" className="px-2 font-semibold">Active Status</label>
      <input
        type="checkbox"
        name="status"
        id="status"
        defaultChecked
        onChange={handleChange}

        className="h-5 w-5 accent-blue-600"
      />
    </div>

    {/* Submit Button */}
    <div className="pt-4">
   
      <button
        type="submit"
        disabled={!isValid}
        onClick={(e)=>handleSubmit(e)}
        className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-20"
      >
      {loading?"Saving....":"Save Student"}
      </button>
    </div>
  </form>
</div>
  )
}

export default AddNewStudent
