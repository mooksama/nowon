import prisma from "@/libs/server/prisma";
import { Latest } from "@/types/index";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const searchParams = new URLSearchParams(url.search);
  const type = searchParams.get("type");
  const order = searchParams.get("order");

  let orderClause = "ORDER BY daily_sum DESC";

  if (order === "name") {
    orderClause = "ORDER BY c.cust_name ASC";
  } else {
    orderClause = "ORDER BY daily_sum DESC";
  }

  const latest = await prisma.power_data.findFirst({
    orderBy: {
      data_date: "desc",
    },
    select: {
      data_date: true,
    },
  });

  if (!latest) {
    return NextResponse.json([]);
  }

  const result = (await prisma.$queryRawUnsafe(
    `
    SELECT 
      p.cust_no,
      c.cust_name,
      c.type,
      c.total_floor_area,
      c.latitude,
      c.longitude,
      (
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
      ) AS daily_sum,
      JSON_ARRAY(
        IFNULL(p.h00_15,0) + IFNULL(p.h00_30,0) + IFNULL(p.h00_45,0) + IFNULL(p.h01_00,0),
        IFNULL(p.h01_15,0) + IFNULL(p.h01_30,0) + IFNULL(p.h01_45,0) + IFNULL(p.h02_00,0),
        IFNULL(p.h02_15,0) + IFNULL(p.h02_30,0) + IFNULL(p.h02_45,0) + IFNULL(p.h03_00,0),
        IFNULL(p.h03_15,0) + IFNULL(p.h03_30,0) + IFNULL(p.h03_45,0) + IFNULL(p.h04_00,0),
        IFNULL(p.h04_15,0) + IFNULL(p.h04_30,0) + IFNULL(p.h04_45,0) + IFNULL(p.h05_00,0),
        IFNULL(p.h05_15,0) + IFNULL(p.h05_30,0) + IFNULL(p.h05_45,0) + IFNULL(p.h06_00,0),
        IFNULL(p.h06_15,0) + IFNULL(p.h06_30,0) + IFNULL(p.h06_45,0) + IFNULL(p.h07_00,0),
        IFNULL(p.h07_15,0) + IFNULL(p.h07_30,0) + IFNULL(p.h07_45,0) + IFNULL(p.h08_00,0),
        IFNULL(p.h08_15,0) + IFNULL(p.h08_30,0) + IFNULL(p.h08_45,0) + IFNULL(p.h09_00,0),
        IFNULL(p.h09_15,0) + IFNULL(p.h09_30,0) + IFNULL(p.h09_45,0) + IFNULL(p.h10_00,0),
        IFNULL(p.h10_15,0) + IFNULL(p.h10_30,0) + IFNULL(p.h10_45,0) + IFNULL(p.h11_00,0),
        IFNULL(p.h11_15,0) + IFNULL(p.h11_30,0) + IFNULL(p.h11_45,0) + IFNULL(p.h12_00,0),
        IFNULL(p.h12_15,0) + IFNULL(p.h12_30,0) + IFNULL(p.h12_45,0) + IFNULL(p.h13_00,0),
        IFNULL(p.h13_15,0) + IFNULL(p.h13_30,0) + IFNULL(p.h13_45,0) + IFNULL(p.h14_00,0),
        IFNULL(p.h14_15,0) + IFNULL(p.h14_30,0) + IFNULL(p.h14_45,0) + IFNULL(p.h15_00,0),
        IFNULL(p.h15_15,0) + IFNULL(p.h15_30,0) + IFNULL(p.h15_45,0) + IFNULL(p.h16_00,0),
        IFNULL(p.h16_15,0) + IFNULL(p.h16_30,0) + IFNULL(p.h16_45,0) + IFNULL(p.h17_00,0),
        IFNULL(p.h17_15,0) + IFNULL(p.h17_30,0) + IFNULL(p.h17_45,0) + IFNULL(p.h18_00,0),
        IFNULL(p.h18_15,0) + IFNULL(p.h18_30,0) + IFNULL(p.h18_45,0) + IFNULL(p.h19_00,0),
        IFNULL(p.h19_15,0) + IFNULL(p.h19_30,0) + IFNULL(p.h19_45,0) + IFNULL(p.h20_00,0),
        IFNULL(p.h20_15,0) + IFNULL(p.h20_30,0) + IFNULL(p.h20_45,0) + IFNULL(p.h21_00,0),
        IFNULL(p.h21_15,0) + IFNULL(p.h21_30,0) + IFNULL(p.h21_45,0) + IFNULL(p.h22_00,0),
        IFNULL(p.h22_15,0) + IFNULL(p.h22_30,0) + IFNULL(p.h22_45,0) + IFNULL(p.h23_00,0),
        IFNULL(p.h23_15,0) + IFNULL(p.h23_30,0) + IFNULL(p.h23_45,0) + IFNULL(p.h24_00,0)
      ) AS hourly
    FROM power_data p
    JOIN customers c 
      ON p.cust_no = c.cust_no
    WHERE p.data_date = ?
    ${type == "0" ? "" : `AND c.type = "${type}"`}
    ${orderClause}
  `,
    latest.data_date
  )) as Latest[];

  return NextResponse.json({
    date: latest.data_date,
    count: result.length,
    data: result,
  });
}
