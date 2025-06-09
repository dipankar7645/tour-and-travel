// app/api/admin-users/route.js
import clientPromise from "../../../lib/mongodb";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(request) {
  try {
    const authHeader = request.headers.get("authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    jwt.verify(token, process.env.JWT_SECRET); // Throws if invalid

    const body = await request.json();
    const { email, name, password } = body;

    if (!email || !name || !password) {
      return new Response(JSON.stringify({ error: "All fields are required." }), { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const client = await clientPromise;
    const db = client.db("royal_tour");

    const existing = await db.collection("users").findOne({ email });
    if (existing) {
      return new Response(JSON.stringify({ error: "User already exists." }), { status: 409 });
    }

    const result = await db.collection("users").insertOne({
      email,
      name,
      password: hashedPassword,
      createdAt: new Date(),
    });

    return new Response(
      JSON.stringify({ message: "Admin user created successfully", id: result.insertedId }),
      { status: 201 }
    );
  } catch (err) {
    console.error("Add Admin Error:", err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}
