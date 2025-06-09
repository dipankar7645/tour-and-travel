// app/api/booking/route.js
import clientPromise from "../../../lib/mongodb";
import jwt from "jsonwebtoken";

export async function POST(request) {
  try {
    const data = await request.json();
    const client = await clientPromise;
    const db = client.db("royal_tour");

    const result = await db.collection("bookings").insertOne(data);

    return new Response(
      JSON.stringify({
        status: 200,
        message: "Booking saved successfully!",
        insertedId: result.insertedId,
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Booking Error:", error);
    return new Response(
      JSON.stringify({ status: 500, error: "Failed to save booking." }),
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const authHeader = request.headers.get("authorization");

    if (!authHeader) {
      console.warn("🚫 Missing Authorization Header");
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
      });
    }

    const token = authHeader.split(" ")[1];

    // 🔍 Log token for debugging
    console.log("🔑 Token received:", token);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("✅ Token verified. Email:", decoded.email);

    const client = await clientPromise;
    const db = client.db("royal_tour");
    const bookings = await db.collection("bookings").find().toArray();

    return new Response(JSON.stringify(bookings), { status: 200 });
  } catch (error) {
    console.error("❌ GET /api/booking failed:", error);
    return new Response(
      JSON.stringify({ error: "Unauthorized or Server Error" }),
      {
        status: 500,
      }
    );
  }
}
