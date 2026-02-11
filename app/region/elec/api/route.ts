import prisma from "@/libs/server/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const searchParams = new URLSearchParams(url.search);
  const gu = searchParams.get("gu");
  const target = searchParams.get("target");
  const regionMainCategory = await prisma.region.findMany({
    where: {
      type: 1,
    },
  });
  const regionSubCategory = await prisma.region.findMany({
    orderBy: [
      {
        name: "asc",
      },
    ],
    where: {
      OR: [
        {
          type: Number(gu) == 1 ? 2 : Number(gu),
        },
        {
          type: Number(gu) == 1 ? 3 : Number(gu),
        },
      ],
    },
  });
  const regionConsumption = await prisma.region_elec_consump.groupBy({
    by: ["year"],
    _sum: {
      type_residential: true,
      type_industrial: true,
      type_general: true,
      type_other: true,
      type_all: true,
    },
  });
  const regionConsumptionByGu = await prisma.region_elec_consump.groupBy({
    by: ["gu", "year"],
    _sum: {
      type_residential: true,
      type_industrial: true,
      type_general: true,
      type_other: true,
      type_all: true,
    },
  });
  const regionConsumptionByDong = await prisma.region_elec_consump.groupBy({
    by: ["dong", "year"],
    _sum: {
      type_residential: true,
      type_industrial: true,
      type_general: true,
      type_other: true,
      type_all: true,
    },
  });
  const regionMainWithConsumption = regionMainCategory.map((region) => {
    const consumption = regionConsumptionByGu.find(
      (item) => item.gu == region.name && item.year == 2022
    );
    const consumptionAll = regionConsumption.find((item) => item.year == 2022);
    return {
      id: region.id,
      name: region.name,
      latitude: region.latitude,
      longitude: region.longitude,
      type_residential:
        region.name == "전체"
          ? consumptionAll?._sum.type_residential
          : consumption?._sum.type_residential,
      type_industrial:
        region.name == "전체"
          ? consumptionAll?._sum.type_industrial
          : consumption?._sum.type_industrial,
      type_general:
        region.name == "전체"
          ? consumptionAll?._sum.type_general
          : consumption?._sum.type_general,
      type_other:
        region.name == "전체"
          ? consumptionAll?._sum.type_other
          : consumption?._sum.type_other,
      type_all:
        region.name == "전체"
          ? consumptionAll?._sum.type_all
          : consumption?._sum.type_all,
    };
  });

  const regionSubWithConsumption = regionSubCategory.map((region) => {
    const consumption = regionConsumptionByDong.find(
      (item) => item.dong == region.name && item.year == 2022
    );
    return {
      id: region.id,
      name: region.name,
      latitude: region.latitude,
      longitude: region.longitude,
      type_residential: consumption?._sum.type_residential,
      type_industrial: consumption?._sum.type_industrial,
      type_general: consumption?._sum.type_general,
      type_other: consumption?._sum.type_other,
      type_all: consumption?._sum.type_all,
    };
  });
  const targeting = await prisma.region.findUnique({
    where: {
      id: Number(target),
    },
    select: {
      name: true,
      type: true,
      latitude: true,
      longitude: true,
    },
  });

  return NextResponse.json({
    regionMainWithConsumption,
    regionSubWithConsumption,
    regionConsumption,
    targeting,
  });
}
