import dbConnect from "../../../lib/db.js";
import Student from "../../../model/Student.js" // Capitalized model name
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    await dbConnect();

    // Parse request body
    const body = await request.json();

    // Create new student
    const newStudent = await Student.create(body);

    console.log("New Student:", newStudent);

    return NextResponse.json(
      {
        success: true,
        message: "Student added successfully",
        student: newStudent,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error while adding student:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Error while adding student",
      },
      { status: 500 }
    );
  }
}