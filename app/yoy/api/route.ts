import prisma from "@/libs/server/prisma";
import { Yoy } from "@/types/index";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const year = 2026;
  const month = Number(searchParams.get("month"));
  const lastYear = year - 1;

  const type = searchParams.get("type");

  let orderClause = "ORDER BY diff DESC";

  if (type === "name") {
    orderClause = "ORDER BY t.cust_name ASC";
  } else {
    orderClause = "ORDER BY diff DESC";
  }

  const result = (await prisma.$queryRawUnsafe(`
    SELECT
      t.cust_no,
      t.cust_name,
      t.lastYear,
      t.thisYear,
      (t.thisYear - t.lastYear) AS diff
    FROM (
      SELECT
        p.cust_no,
        c.cust_name,

        SUM(
          CASE 
            WHEN YEAR(p.data_date) = ${lastYear}
            AND MONTH(p.data_date) = ${month}
            THEN (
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
            )
            ELSE 0
          END
        ) AS lastYear,

        SUM(
          CASE 
            WHEN YEAR(p.data_date) = ${year}
            AND MONTH(p.data_date) = ${month}
            THEN (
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
            )
            ELSE 0
          END
        ) AS thisYear

      FROM power_data p
      JOIN customers c ON p.cust_no = c.cust_no

      WHERE p.data_date >= '${lastYear}-${month.toString().padStart(2, "0")}-01'
        AND p.data_date < '${year}-${(month + 1)
    .toString()
    .padStart(2, "0")}-01'

      GROUP BY p.cust_no
      ) t
      ${orderClause}
      LIMIT 20
  `)) as Yoy[];

  return NextResponse.json({
    date: `${lastYear}년 vs ${year}년 ${month}월`,
    count: result.length,
    data: result,
  });
}
