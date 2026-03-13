"use client"; // if you use app dir, don't forget this line

import { data } from "@/node_modules/autoprefixer/lib/autoprefixer";
import {
  BarChartInCardProps,
  BarChart__DailyProps,
  BarChart__DayProps,
  BarChart__MonthlyProps,
} from "@/types/index";
import dynamic from "next/dynamic";

const ApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function BarChartInCard({
  seriesHourly,
  isMobile,
}: BarChartInCardProps) {
  let categories = [];
  for (let i = 0; i < 24; i++) {
    const hour = String(i).padStart(2, "0");
    const nextHour = String(i + 1).padStart(2, "0");
    categories.push(`${hour}:00~${nextHour}:00`);
  }

  const data = JSON.parse(String(seriesHourly));
  const max = Math.max(...data);

  const option = {
    chart: {
      fontFamily: "__Inter_e66fe9",
      stacked: false,
      toolbar: {
        show: false,
      },
      sparkline: {
        enabled: true,
      },
    },
    colors: [
      ({ value }: any) => {
        return value === max ? "#ffffff" : "#ffffff70";
      },
    ],
    responsive: [
      {
        breakpoint: 480,
        options: {
          legend: {
            position: "bottom",
            offsetX: 0,
            offsetY: 0,
          },
        },
      },
    ],
    states: {
      hover: {
        filter: {
          type: "lighten",
          value: 1,
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    plotOptions: {
      bar: {
        borderRadius: isMobile ? 2 : 3,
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
      categories: categories,
      labels: {
        show: false,
      },
      tickAmount: 5, // 한 시간 단위로만 보이게
    },
    yaxis: {
      show: false,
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
      fixed: {
        enabled: isMobile ? true : false,
        position: "top",
        offsetX: 0,
        offsetY: -80,
      },
      theme: "dark",
      shared: true,
      intersect: false,
      x: {
        formatter: (val: string | number) => `${val}`,
      },
      y: {
        formatter: (data: number) => `${data.toLocaleString("ko-kr")}㎾h`,
        title: {
          formatter: () => "",
        },
      },
    },
  };

  const series = [
    {
      data: data,
    },
  ];
  return (
    <>
      <ApexChart type="bar" options={option} series={series} height="70px" />
    </>
  );
}

export function BarChart__Day({
  seriesDaily,
  date,
  isMobile,
}: BarChart__DayProps) {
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
        borderRadius: isMobile ? 1 : 2,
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
      fixed: {
        enabled: isMobile ? true : false,
        position: "top",
        offsetX: 0,
        offsetY: -80,
      },
      shared: true,
      intersect: false,
      x: {
        formatter: (val: string | number) => `${val}`,
      },
      y: {
        formatter: (data: number) => `${data.toLocaleString("ko-kr")}㎾h`,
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

export function BarChart__Daily({
  seriesLastYear,
  seriesThisYear,
  days,
  isMobile,
}: BarChart__DailyProps) {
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
            offsetX: 0,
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
        borderRadius: isMobile ? 1 : 2,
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
      categories: days,
    },
    yaxis: {
      show: isMobile ? false : true,
      labels: {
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
      fixed: {
        enabled: isMobile ? true : false,
        position: "top",
        offsetX: 0,
        offsetY: -80,
      },
      shared: true,
      intersect: false,
      x: {
        formatter: (data: number) => `${data}일`,
      },
      y: {
        formatter: (data: number) =>
          `${Math.round(data).toLocaleString("ko-kr")}㎾h`,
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

  if (!days) return null;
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
}: BarChart__MonthlyProps) {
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
      show: isMobile ? false : true,
      labels: {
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
      fixed: {
        enabled: isMobile ? true : false,
        position: "top",
        offsetX: 0,
        offsetY: -80,
      },
      shared: true,
      intersect: false,
      y: {
        formatter: (data: number) =>
          `${Math.round(data).toLocaleString("ko-kr")}㎾h`,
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
