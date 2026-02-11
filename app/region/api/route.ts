import prisma from "@/libs/server/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const elec = await prisma.region_elec_consump.groupBy({
    by: ["year"],
    _sum: {
      type_residential: true,
      type_industrial: true,
      type_general: true,
      type_other: true,
      type_all: true,
    },
  });

  const gas = await prisma.region_gas_consump.groupBy({
    by: ["year"],
    _sum: {
      type_residential: true,
      type_industrial: true,
      type_general: true,
      type_other: true,
      type_all: true,
    },
  });

  const elecList = elec.map((item) => Object.values(item._sum));
  const gasList = gas.map((item) => Object.values(item._sum));

  return NextResponse.json({
    elec,
    gas,
    elecList,
    gasList,
  });
}
