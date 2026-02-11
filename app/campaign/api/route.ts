import prisma from "@/libs/server/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const searchParams = new URLSearchParams(url.search);
  const category = searchParams.get("category");
  const campaign =
    Number(category) == 0
      ? await prisma.campaign.findMany({})
      : await prisma.campaign.findMany({
          where: {
            category: Number(category),
          },
        });
  return NextResponse.json({ campaign });
}
