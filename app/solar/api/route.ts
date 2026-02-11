import prisma from "@/libs/server/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const searchParams = new URLSearchParams(url.search);
  const gu = searchParams.get("gu");
  const type = searchParams.get("type");
  const installYear = searchParams.get("install_year");
  const solar = await prisma.solar.findMany({
    where: {
      AND: [
        {
          gu: Number(gu) == 0 ? undefined : String(gu),
        },
        {
          type: Number(type) == 0 ? undefined : Number(type),
        },
        {
          install_year:
            Number(installYear) == 0 ? undefined : Number(installYear),
        },
      ],
    },
  });
  const solarCount = await prisma.solar.count({
    where: {
      AND: [
        {
          gu: Number(gu) == 0 ? undefined : String(gu),
        },
        {
          type: Number(type) == 0 ? undefined : Number(type),
        },
        {
          install_year:
            Number(installYear) == 0 ? undefined : Number(installYear),
        },
      ],
    },
  });
  const solarSumList = await prisma.solar.groupBy({
    by: ["install_year"],
    _sum: {
      volume: true,
    },
    _count: {
      id: true,
    },
  });
  const solarTypeList = await prisma.solar.groupBy({
    by: ["install_year", "type"],
    _count: {
      id: true,
    },
  });
  return NextResponse.json({ solar, solarCount, solarSumList, solarTypeList });
}
