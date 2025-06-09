import clientPromise from "../../../lib/mongodb";
import jwt from "jsonwebtoken";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, mobile, email, subject, message } = body;

    if (!name || !mobile || !email || !subject || !message) {
      return new Response(JSON.stringify({ error: "All fields are required." }), { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("royal_tour");

    const result = await db.collection("contacts").insertOne({
      name,
      mobile,
      email,
      subject,
      message,
      createdAt: new Date(),
    });

    return new Response(JSON.stringify({ message: "Message sent!", id: result.insertedId }), {
      status: 200,
    });
  } catch (err) {
    console.error("Error saving contact form:", err);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
    });
  }
}

export async function GET(request) {
  try {
    const authHeader = request.headers.get("authorization");
    if (!authHeader) {
      console.warn("🚫 No Authorization header found");
      return new Response(JSON.stringify({ error: "Unauthorized: Missing token" }), {
        status: 401,
      });
    }

    const token = authHeader.split(" ")[1];
    console.log("🔐 Token received:", token);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("✅ Token verified for:", decoded.email);

    const client = await clientPromise;
    const db = client.db("royal_tour");

    const contacts = await db.collection("contacts").find().toArray();

    return new Response(JSON.stringify(contacts), { status: 200 });
  } catch (err) {
    console.error("❌ Contact GET Error:", err.message);
    return new Response(
      JSON.stringify({
        error: "Unauthorized or Server Error",
        message: err.message,
      }),
      { status: 401 }
    );
  }
}
