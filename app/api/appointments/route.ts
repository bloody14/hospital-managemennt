import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Appointment } from "@/lib/models/Appointment";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET || "super-secret-jwt-key";

export async function GET(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded: any = jwt.verify(token, JWT_SECRET);
    await connectToDatabase();

    const query = decoded.role === "doctor" ? { doctorId: decoded.userId } : { patientId: decoded.userId };
    const appointments = await Appointment.find(query).populate("patientId", "name email").populate("doctorId", "name email specialization").sort({ date: 1 });

    return NextResponse.json(appointments);
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded: any = jwt.verify(token, JWT_SECRET);
    if (decoded.role !== "patient") {
       return NextResponse.json({ error: "Only patients can book appointments directly" }, { status: 403 });
    }

    const { doctorId, date, reason } = await req.json();

    if (!doctorId || !date) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await connectToDatabase();

    const newAppointment = await Appointment.create({
      patientId: decoded.userId,
      doctorId,
      date,
      reason,
      status: "pending"
    });

    return NextResponse.json(newAppointment, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
