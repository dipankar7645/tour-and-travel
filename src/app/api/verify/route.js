// app/api/verify/route.js
import jwt from 'jsonwebtoken';

export async function POST(request) {
  try {
    const body = await request.json();
    const { token } = body;

    if (!token) {
      return new Response(JSON.stringify({ error: "Token missing" }), { status: 400 });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return new Response(JSON.stringify({ valid: true, email: decoded.email }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ valid: false, error: "Invalid or expired token" }), {
      status: 401,
    });
  }
}
