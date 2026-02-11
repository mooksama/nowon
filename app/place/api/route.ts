import prisma from "@/libs/server/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const searchParams = new URLSearchParams(url.search);
  const gu = searchParams.get("gu");
  const dong = searchParams.get("dong");
  const keyword = searchParams.get("keyword");
  const target = searchParams.get("target");
  let combinedKeyword = [];
  const letterArray = keyword?.split("");
  if (letterArray) {
    for (let i = 0; i <= letterArray.length; i++) {
      for (let j = 2; j <= letterArray.length; j++) {
        combinedKeyword.push(letterArray.slice(i, j).join(""));
      }
    }
  }
  const filteredKeyword = combinedKeyword.filter((word) => word.length >= 2);
  const ultimateKeyword = filteredKeyword.map((word) => ({
    name: {
      contains: word,
    },
  }));

  const apartment = await prisma.apartment.findMany({
    where: {
      OR: ultimateKeyword.length === 0 ? undefined : ultimateKeyword,
      AND: [
        {
          gu: Number(gu) == 0 ? undefined : String(gu),
        },
        {
          dong: Number(dong) == 0 ? undefined : String(dong),
        },
      ],
    },
  });

  const searchedApartment = apartment.map((apt) => {
    const count = filteredKeyword.filter((item) =>
      apt.name.includes(item)
    ).length;
    return {
      id: apt.id,
      name: apt.name,
      address: apt.address,
      gu: apt.gu,
      dong: apt.dong,
      use_date: apt.use_date,
      household: apt.household,
      contract: apt.contract,
      meter_date: apt.meter_date,
      latitude: apt.latitude,
      longitude: apt.longitude,
      count: count,
    };
  });

  const searchedApartmentSorted = searchedApartment.sort(
    (a, b) => b.count - a.count
  );

  const consumption2021 = await prisma.apt_elec_consump.groupBy({
    where: {
      month: {
        gt: 6,
        lt: 12,
      },
      year: {
        equals: 2021,
      },
    },
    by: ["apartment_id", "year"],
    _sum: {
      consumption: true,
    },
  });
  const consumption2022 = await prisma.apt_elec_consump.groupBy({
    where: {
      month: {
        gt: 6,
        lt: 12,
      },
      year: {
        equals: 2022,
      },
    },
    by: ["apartment_id", "year"],
    _sum: {
      consumption: true,
    },
  });
  const dongList = await prisma.apartment.groupBy({
    by: ["gu", "dong"],
  });
  const targeting = await prisma.apartment.findUnique({
    where: {
      id: Number(target),
    },
    include: {
      consumption: true,
    },
  });

  const apartmentBasicInfo = await prisma.apartment.findMany({
    select: {
      id: true,
      name: true,
      address: true,
    },
  });

  const consumptionDiff = consumption2022.map((entry2022) => {
    const entry2021 = consumption2021.find(
      (item) => item.apartment_id === entry2022.apartment_id
    );
    const basicInfo = apartmentBasicInfo.find(
      (item) => item.id === entry2022.apartment_id
    );
    if (entry2021) {
      return {
        apartment_id: entry2022.apartment_id,
        name: basicInfo?.name,
        address: basicInfo?.address,
        consumption2021: Number(entry2021._sum.consumption),
        consumption2022: Number(entry2022._sum.consumption),
        increased:
          Number(entry2021._sum.consumption) -
          Number(entry2022._sum.consumption),
      };
    }
    return null;
  });

  const validConsumptionDiff = consumptionDiff.filter(
    (entry) => entry !== null
  );

  validConsumptionDiff.sort((a, b) => b!.increased - a!.increased);
  const top10ConsumptionDiff = validConsumptionDiff.slice(0, 10);

  return NextResponse.json({
    searchedApartmentSorted,
    dongList,
    targeting,
    top10ConsumptionDiff,
  });
}
