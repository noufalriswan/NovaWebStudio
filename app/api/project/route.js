import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    console.log("Received:", body);

    const project = await Project.create(body);

    console.log("Saved:", project);

    return NextResponse.json({
      success: true,
      project,
    });
  } catch (err) {
    console.error("Mongo Error:", err);

    return NextResponse.json(
      {
        success: false,
        error: err.message,
      },
      {
        status: 500,
      }
    );
  }
}