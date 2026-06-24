import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { bookingSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const parsed = bookingSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: parsed.error.errors[0].message }, { status: 400 });
  }
  await prisma.bookingRequest.create({ data: parsed.data });
  return NextResponse.json({ ok: true, message: "Your booking request has been sent." });
}
