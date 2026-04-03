import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/lib/models/User";

export async function GET(req: Request) {
  try {
    await connectToDatabase();
    
    const { searchParams } = new URL(req.url);
    const specialization = searchParams.get("specialization");

    const query: any = { role: "doctor" };
    if (specialization) {
      query.specialization = new RegExp(specialization, "i");
    }

    const doctors = await User.find(query).select("-password");

    return NextResponse.json(doctors);
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
