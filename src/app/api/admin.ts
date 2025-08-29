import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const { token } = await req.json();

  const cookie = await cookies()
  cookie.set({
    name: "llh-tk",
    value: token,
    httpOnly: true, // secure against XSS
    secure: true,
    sameSite: "lax",
    path: "/",
  });

  return NextResponse.json({ success: true });
}
