"use client"; // if you use app dir, don't forget this line

import { fetcher } from "@/libs/client/utils";
import {
  ChartProps,
  LineChart__placeSummerWinterProps,
  SolarChartResponse,
} from "@/types";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import useSWR from "swr";
const ApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function BarChart__Daily({ seriesDaily, date, isMobile }) {
  const categories = Array.from({ length: 96 }, (_, i) => {
    const hour = String(Math.floor(i / 4)).padStart(2, "0");
    const minute = String((i % 4) * 15).padStart(2, "0");
    return `${date} ${hour}:${minute}`;
  });

  const option = {
    chart: {
      fontFamily: "__Inter_e66fe9",
      stacked: false,
      toolbar: {
        show: isMobile ? false : true,
      },
      zoom: {
        enabled: isMobile ? false : true,
      },
    },
    colors: ["#3D62AD"],
    responsive: [
      {
        breakpoint: 480,
        options: {
          legend: {
            position: "bottom",
            offsetX: -10,
            offsetY: 0,
          },
        },
      },
    ],
    dataLabels: {
      enabled: false,
    },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: isMobile ? 1 : 3,
        dataLabels: {
          total: {
            enabled: true,
            style: {
              fontSize: "13px",
              fontWeight: 900,
            },
          },
        },
      },
    },
    xaxis: {
      categories,
      labels: {
        formatter: function (value: string) {
          return value.slice(10);
        },
        rotate: 0,
        hideOverlappingLabels: true,
        showDuplicates: false,
      },
      tickAmount: 5, // 한 시간 단위로만 보이게
    },
    yaxis: {
      labels: {
        show: isMobile ? false : true,
        formatter: function (val: number) {
          return Math.round(val).toLocaleString("ko-kr");
        },
      },
    },
    legend: {
      itemMargin: {
        horizontal: 10,
        vertical: 10,
      },
    },
    fill: {
      opacity: 1,
    },
    tooltip: {
      shared: true,
      intersect: false,
      x: {
        formatter: (val: number) => val,
      },
      y: {
        formatter: (data: number) => data.toLocaleString("ko-kr"),
        title: {
          formatter: () => "",
        },
      },
    },
  };

  const series = [
    {
      data: seriesDaily,
    },
  ];

  return (
    <>
      <ApexChart type="bar" options={option} series={series} height="350px" />
    </>
  );
}

export function BarChart__Monthly({
  seriesLastYear,
  seriesThisYear,
  isMobile,
}) {
  const option = {
    chart: {
      fontFamily: "__Inter_e66fe9",
      stacked: false,
      toolbar: {
        show: isMobile ? false : true,
      },
      zoom: {
        enabled: isMobile ? false : true,
      },
    },
    colors: ["#cbd5e9", "#3D62AD"],
    responsive: [
      {
        breakpoint: 480,
        options: {
          legend: {
            position: "bottom",
            offsetX: -10,
            offsetY: 0,
          },
        },
      },
    ],
    dataLabels: {
      enabled: false,
    },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: isMobile ? 1 : 3,
        dataLabels: {
          total: {
            enabled: true,
            style: {
              fontSize: "13px",
              fontWeight: 900,
            },
          },
        },
      },
    },
    xaxis: {
      categories: [
        "1월",
        "2월",
        "3월",
        "4월",
        "5월",
        "6월",
        "7월",
        "8월",
        "9월",
        "10월",
        "11월",
        "12월",
      ],
    },
    yaxis: {
      labels: {
        show: isMobile ? false : true,
        formatter: function (val: number) {
          return Math.round(val).toLocaleString("ko-kr");
        },
      },
    },
    legend: {
      itemMargin: {
        horizontal: 10,
        vertical: 10,
      },
    },
    fill: {
      opacity: 1,
    },
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: (data: number) => Math.round(data).toLocaleString("ko-kr"),
      },
    },
  };

  const series = [
    {
      name: "작년",
      data: seriesLastYear,
    },
    {
      name: "올해",
      data: seriesThisYear,
    },
  ];

  return (
    <>
      <ApexChart type="bar" options={option} series={series} height="350px" />
    </>
  );
}
