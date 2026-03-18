import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const client = await clientPromise;

    // Try accessing your database
    const db = client.db("carhire");

    // Just ping database (no insert yet)
    await db.command({ ping: 1 });

    return NextResponse.json({
      success: true,
      message: "✅ Database connected successfully!",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "❌ Connection failed",
        error: (error as Error).message,
      },
      { status: 500 }
    );
  }
}
