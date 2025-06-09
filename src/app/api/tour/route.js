import clientPromise from "../../../lib/mongodb";
import jwt from "jsonwebtoken";

// POST: Book a Tour
export async function POST(request) {
  try {
    const data = await request.json();
    const client = await clientPromise;
    const db = client.db("royal_tour");

    const result = await db.collection("tours").insertOne(data);

    return new Response(
      JSON.stringify({
        status: 200,
        message: "Tour booking successful!",
        insertedId: result.insertedId,
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Tour Booking Error:", error);
    return new Response(
      JSON.stringify({ status: 500, error: "Failed to book tour." }),
      { status: 500 }
    );
  }
}

// GET: View All Booked Tours (Auth Protected)
export async function GET(request) {
  try {
    const authHeader = request.headers.get("authorization");

    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const client = await clientPromise;
    const db = client.db("royal_tour");

    const tours = await db.collection("tours").find({ email: decoded.email }).toArray();

    return new Response(JSON.stringify(tours), { status: 200 });
  } catch (error) {
    console.error("❌ GET /api/tour failed:", error);
    return new Response(
      JSON.stringify({ error: "Unauthorized or Server Error" }),
      { status: 500 }
    );
  }
}
