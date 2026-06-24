import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { portfolioSchema } from "@/lib/validators";

export async function POST(request: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ ok: false }, { status: 401 });
  const parsed = portfolioSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ ok: false, message: parsed.error.errors[0].message }, { status: 400 });
  const item = await prisma.portfolioItem.create({
    data: { ...parsed.data, videoUrl: parsed.data.videoUrl || null }
  });
  return NextResponse.json({ ok: true, item });
}
