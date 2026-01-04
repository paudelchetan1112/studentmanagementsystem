import dbConnect from "../../../lib/db.js";
import student from "../../../model/student";
import { NextResponse } from "next/server";
export async function POST(request){
try{
await dbConnect();
const body=await res.json();
const newstudent=await student.create(body)
console.log("New Student:", newstudent)

 return NextResponse({ success: true, message: "Student added successfully", student: newstudent },
      { status: 201 })

}catch(error){
    console.log("Error while adding student", error)
    return NextResponse.json({
        success:false, 
        error:"error while adding student"
    }, {status:501})

}
}