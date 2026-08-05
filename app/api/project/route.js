import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";

export async function POST(request) {
  try {
    // Connect to MongoDB
    await connectDB();

    // Read form data
    const body = await request.json();

    // ✅ Check for duplicate submissions
    const existing = await Project.findOne({
      email: body.email,
      createdAt: {
        $gte: new Date(Date.now() - 60 * 1000), // Last 1 minute
      },
    });

    if (existing) {
      return NextResponse.json(
        {
          success: false,
          message: "You have already submitted a request. Please wait 1 minute.",
        },
        { status: 409 }
      );
    }

    // ✅ Save to MongoDB
    const project = await Project.create(body);

    return NextResponse.json({
      success: true,
      message: "Project submitted successfully",
      project,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}