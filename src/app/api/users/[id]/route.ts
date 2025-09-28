// FILE: app/api/users/[id]/route.ts

import { NextRequest, NextResponse } from "next/server";
// import { auth } from "@/auth";
import dbConnect from "@/lib/config/db";
import { User } from "@/models/User";
import { UpdateUserSchema } from "@/validations/user";

interface Params {
  params: { id: string };
}

// GET: Fetch a single user by ID
export async function GET(request: NextRequest, { params }: Params) {
//   const session = await auth();
//   if (session?.user?.role !== "superuser") {
//     return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
//   }

  try {
    await dbConnect();
    const user = await User.findById(params.id).select("-password");
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch user" }, { status: 500 });
  }
}

// PUT: Update a user by ID
export async function PUT(request: NextRequest, { params }: Params) {
//   const session = await auth();
//   if (session?.user?.role !== "superuser") {
//     return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
//   }

  const body = await request.json();
  const validation = UpdateUserSchema.safeParse(body);

  if (!validation.success) {
    return NextResponse.json({ error: validation.error.format() }, { status: 400 });
  }

  try {
    await dbConnect();
    const updatedUser = await User.findByIdAndUpdate(
      params.id,
      validation.data,
      { new: true } // Return the updated document
    ).select("-password");

    if (!updatedUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(updatedUser);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
  }
}

// DELETE: Delete a user by ID
export async function DELETE(request: NextRequest, { params }: Params) {
//   const session = await auth();
//   if (session?.user?.role !== "superuser") {
//     return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
//   }

  try {
    await dbConnect();
    const deletedUser = await User.findByIdAndDelete(params.id);

    if (!deletedUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "User deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 });
  }
}