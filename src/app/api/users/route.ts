// FILE: app/api/users/route.ts

import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
// import { auth } from "@/auth";
import dbConnect from "@/lib/config/db";
import { User } from "@/models/User";
import { CreateUserSchema } from "@/validations/user";

// GET: Fetch all users
export async function GET() {
//   const session = await auth();
//   if (session?.user?.role !== "superuser") {
//     return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
//   }

  try {
    await dbConnect();
    const users = await User.find({}).select("-password").sort({ createdAt: -1 });
    return NextResponse.json(users);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}

// POST: Create a new user
export async function POST(request: Request) {
//   const session = await auth();
//   if (!session || session.user?.role !== "superuser") {
//     return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
//   }

  const body = await request.json();
  const validation = CreateUserSchema.safeParse(body);

  if (!validation.success) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const { username, password, role, allowedTabs } = validation.data;

  try {
    await dbConnect();

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return NextResponse.json({ error: "Username already exists" }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = new User({
      username,
      password: hashedPassword,
      role,
      allowedTabs,
    //   createdBy: session.user.id,
    });

    await newUser.save();
    
    const userResponse = newUser.toObject();
    // delete userResponse.password;

    return NextResponse.json(userResponse, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
  }
}