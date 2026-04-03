import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/lib/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "super-secret-jwt-key";

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const { name, email, password, role, specialization } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const userRole = role || "patient";

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role: userRole,
      specialization: userRole === "doctor" ? specialization : undefined,
    });

    const token = jwt.sign({ userId: newUser._id, role: newUser.role }, JWT_SECRET, { expiresIn: "1d" });

    const response = NextResponse.json({ message: "User registered successfully", user: { id: newUser._id, name: newUser.name, role: newUser.role } }, { status: 201 });
    response.cookies.set("token", token, { httpOnly: true, secure: process.env.NODE_ENV === "production" });

    return response;
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
