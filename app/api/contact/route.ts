import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const parsed = contactSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: parsed.error.errors[0].message }, { status: 400 });
  }
  await prisma.contactSubmission.create({ data: parsed.data });
  return NextResponse.json({ ok: true, message: "Your message has been received." });
}
