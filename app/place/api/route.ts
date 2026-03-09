import prisma from "@/libs/server/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const searchParams = new URLSearchParams(url.search);
  const type = searchParams.get("type");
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
    cust_name: {
      contains: word,
    },
  }));

  const list = await prisma.customers.findMany({
    where: {
      OR: ultimateKeyword.length === 0 ? undefined : ultimateKeyword,
      AND: [
        {
          type: Number(type) == 0 ? undefined : String(type),
        },
        {
          dong: Number(dong) == 0 ? undefined : String(dong),
        },
      ],
    },
  });

  const listSearched = list.map((place) => {
    const count = filteredKeyword.filter((item) =>
      place.cust_name?.includes(item)
    ).length;
    return {
      cust_no: place.cust_no,
      cust_name: place.cust_name,
      address: place.address,
      count: count,
    };
  });

  const listSorted = listSearched.sort((a, b) => b.count - a.count);

  const latest = await prisma.power_data.findFirst({
    orderBy: {
      data_date: "desc",
    },
    select: {
      data_date: true,
    },
  });

  if (!latest) {
    return NextResponse.json({ message: "데이터 없음", status: 404 });
  }

  const targeting = await prisma.customers.findUnique({
    where: {
      cust_no: String(target),
    },
    include: {
      power_data: {
        where: {
          data_date: {
            equals: latest.data_date,
          },
        },
        select: {
          data_date: true,
          h00_15: true,
          h00_30: true,
          h00_45: true,
          h01_00: true,
          h01_15: true,
          h01_30: true,
          h01_45: true,
          h02_00: true,
          h02_15: true,
          h02_30: true,
          h02_45: true,
          h03_00: true,
          h03_15: true,
          h03_30: true,
          h03_45: true,
          h04_00: true,
          h04_15: true,
          h04_30: true,
          h04_45: true,
          h05_00: true,
          h05_15: true,
          h05_30: true,
          h05_45: true,
          h06_00: true,
          h06_15: true,
          h06_30: true,
          h06_45: true,
          h07_00: true,
          h07_15: true,
          h07_30: true,
          h07_45: true,
          h08_00: true,
          h08_15: true,
          h08_30: true,
          h08_45: true,
          h09_00: true,
          h09_15: true,
          h09_30: true,
          h09_45: true,
          h10_00: true,
          h10_15: true,
          h10_30: true,
          h10_45: true,
          h11_00: true,
          h11_15: true,
          h11_30: true,
          h11_45: true,
          h12_00: true,
          h12_15: true,
          h12_30: true,
          h12_45: true,
          h13_00: true,
          h13_15: true,
          h13_30: true,
          h13_45: true,
          h14_00: true,
          h14_15: true,
          h14_30: true,
          h14_45: true,
          h15_00: true,
          h15_15: true,
          h15_30: true,
          h15_45: true,
          h16_00: true,
          h16_15: true,
          h16_30: true,
          h16_45: true,
          h17_00: true,
          h17_15: true,
          h17_30: true,
          h17_45: true,
          h18_00: true,
          h18_15: true,
          h18_30: true,
          h18_45: true,
          h19_00: true,
          h19_15: true,
          h19_30: true,
          h19_45: true,
          h20_00: true,
          h20_15: true,
          h20_30: true,
          h20_45: true,
          h21_00: true,
          h21_15: true,
          h21_30: true,
          h21_45: true,
          h22_00: true,
          h22_15: true,
          h22_30: true,
          h22_45: true,
          h23_00: true,
          h23_15: true,
          h23_30: true,
          h23_45: true,
          h24_00: true,
        },
      },
    },
  });

  const now = new Date();
  const thisYear = now.getFullYear();
  const lastYear = thisYear - 1;
  const month = now.getMonth() + 1;

  const yoyDaily = await prisma.$queryRaw<
    { day: number; lastYear: number; thisYear: number }[]
  >`
SELECT 
  d.day,
  COALESCE(SUM(CASE WHEN YEAR(p.data_date) = ${lastYear} THEN (
    IFNULL(p.h00_15,0)+IFNULL(p.h00_30,0)+IFNULL(p.h00_45,0)+IFNULL(p.h01_00,0)+
    IFNULL(p.h01_15,0)+IFNULL(p.h01_30,0)+IFNULL(p.h01_45,0)+
    IFNULL(p.h02_00,0)+IFNULL(p.h02_15,0)+IFNULL(p.h02_30,0)+IFNULL(p.h02_45,0)+
    IFNULL(p.h03_00,0)+IFNULL(p.h03_15,0)+IFNULL(p.h03_30,0)+IFNULL(p.h03_45,0)+
    IFNULL(p.h04_00,0)+IFNULL(p.h04_15,0)+IFNULL(p.h04_30,0)+IFNULL(p.h04_45,0)+
    IFNULL(p.h05_00,0)+IFNULL(p.h05_15,0)+IFNULL(p.h05_30,0)+IFNULL(p.h05_45,0)+
    IFNULL(p.h06_00,0)+IFNULL(p.h06_15,0)+IFNULL(p.h06_30,0)+IFNULL(p.h06_45,0)+
    IFNULL(p.h07_00,0)+IFNULL(p.h07_15,0)+IFNULL(p.h07_30,0)+IFNULL(p.h07_45,0)+
    IFNULL(p.h08_00,0)+IFNULL(p.h08_15,0)+IFNULL(p.h08_30,0)+IFNULL(p.h08_45,0)+
    IFNULL(p.h09_00,0)+IFNULL(p.h09_15,0)+IFNULL(p.h09_30,0)+IFNULL(p.h09_45,0)+
    IFNULL(p.h10_00,0)+IFNULL(p.h10_15,0)+IFNULL(p.h10_30,0)+IFNULL(p.h10_45,0)+
    IFNULL(p.h11_00,0)+IFNULL(p.h11_15,0)+IFNULL(p.h11_30,0)+IFNULL(p.h11_45,0)+
    IFNULL(p.h12_00,0)+IFNULL(p.h12_15,0)+IFNULL(p.h12_30,0)+IFNULL(p.h12_45,0)+
    IFNULL(p.h13_00,0)+IFNULL(p.h13_15,0)+IFNULL(p.h13_30,0)+IFNULL(p.h13_45,0)+
    IFNULL(p.h14_00,0)+IFNULL(p.h14_15,0)+IFNULL(p.h14_30,0)+IFNULL(p.h14_45,0)+
    IFNULL(p.h15_00,0)+IFNULL(p.h15_15,0)+IFNULL(p.h15_30,0)+IFNULL(p.h15_45,0)+
    IFNULL(p.h16_00,0)+IFNULL(p.h16_15,0)+IFNULL(p.h16_30,0)+IFNULL(p.h16_45,0)+
    IFNULL(p.h17_00,0)+IFNULL(p.h17_15,0)+IFNULL(p.h17_30,0)+IFNULL(p.h17_45,0)+
    IFNULL(p.h18_00,0)+IFNULL(p.h18_15,0)+IFNULL(p.h18_30,0)+IFNULL(p.h18_45,0)+
    IFNULL(p.h19_00,0)+IFNULL(p.h19_15,0)+IFNULL(p.h19_30,0)+IFNULL(p.h19_45,0)+
    IFNULL(p.h20_00,0)+IFNULL(p.h20_15,0)+IFNULL(p.h20_30,0)+IFNULL(p.h20_45,0)+
    IFNULL(p.h21_00,0)+IFNULL(p.h21_15,0)+IFNULL(p.h21_30,0)+IFNULL(p.h21_45,0)+
    IFNULL(p.h22_00,0)+IFNULL(p.h22_15,0)+IFNULL(p.h22_30,0)+IFNULL(p.h22_45,0)+
    IFNULL(p.h23_00,0)+IFNULL(p.h23_15,0)+IFNULL(p.h23_30,0)+IFNULL(p.h23_45,0)+
    IFNULL(p.h24_00,0)
  ) END),0) AS lastYear,

  COALESCE(SUM(CASE WHEN YEAR(p.data_date) = ${thisYear} THEN (
    IFNULL(p.h00_15,0)+IFNULL(p.h00_30,0)+IFNULL(p.h00_45,0)+IFNULL(p.h01_00,0)+
    IFNULL(p.h01_15,0)+IFNULL(p.h01_30,0)+IFNULL(p.h01_45,0)+
    IFNULL(p.h02_00,0)+IFNULL(p.h02_15,0)+IFNULL(p.h02_30,0)+IFNULL(p.h02_45,0)+
    IFNULL(p.h03_00,0)+IFNULL(p.h03_15,0)+IFNULL(p.h03_30,0)+IFNULL(p.h03_45,0)+
    IFNULL(p.h04_00,0)+IFNULL(p.h04_15,0)+IFNULL(p.h04_30,0)+IFNULL(p.h04_45,0)+
    IFNULL(p.h05_00,0)+IFNULL(p.h05_15,0)+IFNULL(p.h05_30,0)+IFNULL(p.h05_45,0)+
    IFNULL(p.h06_00,0)+IFNULL(p.h06_15,0)+IFNULL(p.h06_30,0)+IFNULL(p.h06_45,0)+
    IFNULL(p.h07_00,0)+IFNULL(p.h07_15,0)+IFNULL(p.h07_30,0)+IFNULL(p.h07_45,0)+
    IFNULL(p.h08_00,0)+IFNULL(p.h08_15,0)+IFNULL(p.h08_30,0)+IFNULL(p.h08_45,0)+
    IFNULL(p.h09_00,0)+IFNULL(p.h09_15,0)+IFNULL(p.h09_30,0)+IFNULL(p.h09_45,0)+
    IFNULL(p.h10_00,0)+IFNULL(p.h10_15,0)+IFNULL(p.h10_30,0)+IFNULL(p.h10_45,0)+
    IFNULL(p.h11_00,0)+IFNULL(p.h11_15,0)+IFNULL(p.h11_30,0)+IFNULL(p.h11_45,0)+
    IFNULL(p.h12_00,0)+IFNULL(p.h12_15,0)+IFNULL(p.h12_30,0)+IFNULL(p.h12_45,0)+
    IFNULL(p.h13_00,0)+IFNULL(p.h13_15,0)+IFNULL(p.h13_30,0)+IFNULL(p.h13_45,0)+
    IFNULL(p.h14_00,0)+IFNULL(p.h14_15,0)+IFNULL(p.h14_30,0)+IFNULL(p.h14_45,0)+
    IFNULL(p.h15_00,0)+IFNULL(p.h15_15,0)+IFNULL(p.h15_30,0)+IFNULL(p.h15_45,0)+
    IFNULL(p.h16_00,0)+IFNULL(p.h16_15,0)+IFNULL(p.h16_30,0)+IFNULL(p.h16_45,0)+
    IFNULL(p.h17_00,0)+IFNULL(p.h17_15,0)+IFNULL(p.h17_30,0)+IFNULL(p.h17_45,0)+
    IFNULL(p.h18_00,0)+IFNULL(p.h18_15,0)+IFNULL(p.h18_30,0)+IFNULL(p.h18_45,0)+
    IFNULL(p.h19_00,0)+IFNULL(p.h19_15,0)+IFNULL(p.h19_30,0)+IFNULL(p.h19_45,0)+
    IFNULL(p.h20_00,0)+IFNULL(p.h20_15,0)+IFNULL(p.h20_30,0)+IFNULL(p.h20_45,0)+
    IFNULL(p.h21_00,0)+IFNULL(p.h21_15,0)+IFNULL(p.h21_30,0)+IFNULL(p.h21_45,0)+
    IFNULL(p.h22_00,0)+IFNULL(p.h22_15,0)+IFNULL(p.h22_30,0)+IFNULL(p.h22_45,0)+
    IFNULL(p.h23_00,0)+IFNULL(p.h23_15,0)+IFNULL(p.h23_30,0)+IFNULL(p.h23_45,0)+
    IFNULL(p.h24_00,0)
  ) END),0) AS thisYear

FROM (
  SELECT 1 AS day UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4
  UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8
  UNION ALL SELECT 9 UNION ALL SELECT 10 UNION ALL SELECT 11 UNION ALL SELECT 12
  UNION ALL SELECT 13 UNION ALL SELECT 14 UNION ALL SELECT 15 UNION ALL SELECT 16
  UNION ALL SELECT 17 UNION ALL SELECT 18 UNION ALL SELECT 19 UNION ALL SELECT 20
  UNION ALL SELECT 21 UNION ALL SELECT 22 UNION ALL SELECT 23 UNION ALL SELECT 24
  UNION ALL SELECT 25 UNION ALL SELECT 26 UNION ALL SELECT 27 UNION ALL SELECT 28
  UNION ALL SELECT 29 UNION ALL SELECT 30 UNION ALL SELECT 31
) d

LEFT JOIN power_data p
  ON DAY(p.data_date) = d.day
  AND MONTH(p.data_date) = ${month}
  AND p.cust_no = ${target}
  AND YEAR(p.data_date) IN (${lastYear}, ${thisYear})

GROUP BY d.day
ORDER BY d.day ASC
`;

  const yoyMonthly = await prisma.$queryRaw<
    { month: number; lastYear: number; thisYear: number }[]
  >`
    SELECT 
      m.month,
      COALESCE(SUM(CASE WHEN YEAR(p.data_date) = ${lastYear} THEN (
        IFNULL(p.h00_15,0) + IFNULL(p.h00_30,0) + IFNULL(p.h00_45,0) + IFNULL(p.h01_00,0) +
        IFNULL(p.h01_15,0) + IFNULL(p.h01_30,0) + IFNULL(p.h01_45,0) +
        IFNULL(p.h02_00,0) + IFNULL(p.h02_15,0) + IFNULL(p.h02_30,0) + IFNULL(p.h02_45,0) +
        IFNULL(p.h03_00,0) + IFNULL(p.h03_15,0) + IFNULL(p.h03_30,0) + IFNULL(p.h03_45,0) +
        IFNULL(p.h04_00,0) + IFNULL(p.h04_15,0) + IFNULL(p.h04_30,0) + IFNULL(p.h04_45,0) +
        IFNULL(p.h05_00,0) + IFNULL(p.h05_15,0) + IFNULL(p.h05_30,0) + IFNULL(p.h05_45,0) +
        IFNULL(p.h06_00,0) + IFNULL(p.h06_15,0) + IFNULL(p.h06_30,0) + IFNULL(p.h06_45,0) +
        IFNULL(p.h07_00,0) + IFNULL(p.h07_15,0) + IFNULL(p.h07_30,0) + IFNULL(p.h07_45,0) +
        IFNULL(p.h08_00,0) + IFNULL(p.h08_15,0) + IFNULL(p.h08_30,0) + IFNULL(p.h08_45,0) +
        IFNULL(p.h09_00,0) + IFNULL(p.h09_15,0) + IFNULL(p.h09_30,0) + IFNULL(p.h09_45,0) +
        IFNULL(p.h10_00,0) + IFNULL(p.h10_15,0) + IFNULL(p.h10_30,0) + IFNULL(p.h10_45,0) +
        IFNULL(p.h11_00,0) + IFNULL(p.h11_15,0) + IFNULL(p.h11_30,0) + IFNULL(p.h11_45,0) +
        IFNULL(p.h12_00,0) + IFNULL(p.h12_15,0) + IFNULL(p.h12_30,0) + IFNULL(p.h12_45,0) +
        IFNULL(p.h13_00,0) + IFNULL(p.h13_15,0) + IFNULL(p.h13_30,0) + IFNULL(p.h13_45,0) +
        IFNULL(p.h14_00,0) + IFNULL(p.h14_15,0) + IFNULL(p.h14_30,0) + IFNULL(p.h14_45,0) +
        IFNULL(p.h15_00,0) + IFNULL(p.h15_15,0) + IFNULL(p.h15_30,0) + IFNULL(p.h15_45,0) +
        IFNULL(p.h16_00,0) + IFNULL(p.h16_15,0) + IFNULL(p.h16_30,0) + IFNULL(p.h16_45,0) +
        IFNULL(p.h17_00,0) + IFNULL(p.h17_15,0) + IFNULL(p.h17_30,0) + IFNULL(p.h17_45,0) +
        IFNULL(p.h18_00,0) + IFNULL(p.h18_15,0) + IFNULL(p.h18_30,0) + IFNULL(p.h18_45,0) +
        IFNULL(p.h19_00,0) + IFNULL(p.h19_15,0) + IFNULL(p.h19_30,0) + IFNULL(p.h19_45,0) +
        IFNULL(p.h20_00,0) + IFNULL(p.h20_15,0) + IFNULL(p.h20_30,0) + IFNULL(p.h20_45,0) +
        IFNULL(p.h21_00,0) + IFNULL(p.h21_15,0) + IFNULL(p.h21_30,0) + IFNULL(p.h21_45,0) +
        IFNULL(p.h22_00,0) + IFNULL(p.h22_15,0) + IFNULL(p.h22_30,0) + IFNULL(p.h22_45,0) +
        IFNULL(p.h23_00,0) + IFNULL(p.h23_15,0) + IFNULL(p.h23_30,0) + IFNULL(p.h23_45,0) +
        IFNULL(p.h24_00,0)
      ) END), 0) AS lastYear,
      COALESCE(SUM(CASE WHEN YEAR(p.data_date) = ${thisYear} THEN (
        IFNULL(p.h00_15,0) + IFNULL(p.h00_30,0) + IFNULL(p.h00_45,0) + IFNULL(p.h01_00,0) +
        IFNULL(p.h01_15,0) + IFNULL(p.h01_30,0) + IFNULL(p.h01_45,0) +
        IFNULL(p.h02_00,0) + IFNULL(p.h02_15,0) + IFNULL(p.h02_30,0) + IFNULL(p.h02_45,0) +
        IFNULL(p.h03_00,0) + IFNULL(p.h03_15,0) + IFNULL(p.h03_30,0) + IFNULL(p.h03_45,0) +
        IFNULL(p.h04_00,0) + IFNULL(p.h04_15,0) + IFNULL(p.h04_30,0) + IFNULL(p.h04_45,0) +
        IFNULL(p.h05_00,0) + IFNULL(p.h05_15,0) + IFNULL(p.h05_30,0) + IFNULL(p.h05_45,0) +
        IFNULL(p.h06_00,0) + IFNULL(p.h06_15,0) + IFNULL(p.h06_30,0) + IFNULL(p.h06_45,0) +
        IFNULL(p.h07_00,0) + IFNULL(p.h07_15,0) + IFNULL(p.h07_30,0) + IFNULL(p.h07_45,0) +
        IFNULL(p.h08_00,0) + IFNULL(p.h08_15,0) + IFNULL(p.h08_30,0) + IFNULL(p.h08_45,0) +
        IFNULL(p.h09_00,0) + IFNULL(p.h09_15,0) + IFNULL(p.h09_30,0) + IFNULL(p.h09_45,0) +
        IFNULL(p.h10_00,0) + IFNULL(p.h10_15,0) + IFNULL(p.h10_30,0) + IFNULL(p.h10_45,0) +
        IFNULL(p.h11_00,0) + IFNULL(p.h11_15,0) + IFNULL(p.h11_30,0) + IFNULL(p.h11_45,0) +
        IFNULL(p.h12_00,0) + IFNULL(p.h12_15,0) + IFNULL(p.h12_30,0) + IFNULL(p.h12_45,0) +
        IFNULL(p.h13_00,0) + IFNULL(p.h13_15,0) + IFNULL(p.h13_30,0) + IFNULL(p.h13_45,0) +
        IFNULL(p.h14_00,0) + IFNULL(p.h14_15,0) + IFNULL(p.h14_30,0) + IFNULL(p.h14_45,0) +
        IFNULL(p.h15_00,0) + IFNULL(p.h15_15,0) + IFNULL(p.h15_30,0) + IFNULL(p.h15_45,0) +
        IFNULL(p.h16_00,0) + IFNULL(p.h16_15,0) + IFNULL(p.h16_30,0) + IFNULL(p.h16_45,0) +
        IFNULL(p.h17_00,0) + IFNULL(p.h17_15,0) + IFNULL(p.h17_30,0) + IFNULL(p.h17_45,0) +
        IFNULL(p.h18_00,0) + IFNULL(p.h18_15,0) + IFNULL(p.h18_30,0) + IFNULL(p.h18_45,0) +
        IFNULL(p.h19_00,0) + IFNULL(p.h19_15,0) + IFNULL(p.h19_30,0) + IFNULL(p.h19_45,0) +
        IFNULL(p.h20_00,0) + IFNULL(p.h20_15,0) + IFNULL(p.h20_30,0) + IFNULL(p.h20_45,0) +
        IFNULL(p.h21_00,0) + IFNULL(p.h21_15,0) + IFNULL(p.h21_30,0) + IFNULL(p.h21_45,0) +
        IFNULL(p.h22_00,0) + IFNULL(p.h22_15,0) + IFNULL(p.h22_30,0) + IFNULL(p.h22_45,0) +
        IFNULL(p.h23_00,0) + IFNULL(p.h23_15,0) + IFNULL(p.h23_30,0) + IFNULL(p.h23_45,0) +
        IFNULL(p.h24_00,0)
      ) END), 0) AS thisYear
    FROM (
      SELECT 1 AS month UNION ALL
      SELECT 2 UNION ALL
      SELECT 3 UNION ALL
      SELECT 4 UNION ALL
      SELECT 5 UNION ALL
      SELECT 6 UNION ALL
      SELECT 7 UNION ALL
      SELECT 8 UNION ALL
      SELECT 9 UNION ALL
      SELECT 10 UNION ALL
      SELECT 11 UNION ALL
      SELECT 12
    ) m
    LEFT JOIN power_data p
      ON MONTH(p.data_date) = m.month
      AND p.cust_no = ${target}
      AND YEAR(p.data_date) IN (${lastYear}, ${thisYear})
    GROUP BY m.month
    ORDER BY m.month ASC
  `;

  return NextResponse.json({
    list: listSorted,
    target: { targeting, yoyDaily, yoyMonthly },
  });
}
