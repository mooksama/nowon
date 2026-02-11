"use client"; // if you use app dir, don't forget this line

import { fetcher } from "@/libs/client/utils";
import {
  BarChart__placeConsumptionProps,
  ChartProps,
  DonutResponse,
  KpxEnergySourceType,
  LineChart__placeSummerWinterProps,
  SolarChartResponse,
} from "@/types";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import useSWR from "swr";
const ApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function DonutChart__elec({ isMobile }: ChartProps) {
  const { data: elecData } = useSWR<DonutResponse>(`region/api`, fetcher);
  const option = {
    chart: {
      fontFamily: "__Inter_e66fe9",
    },
    colors: ["#D30045", "#FEA840", "#9AD17D", "#BC997B"],
    plotOptions: {
      pie: {
        donut: {
          labels: {
            show: true,
            total: {
              showAlways: true,
              show: true,
              label: "단위: ㎿h",
              formatter: function () {
                // console.log(w);
                return "전기";
              },
            },
          },
        },
      },
    },
    tooltip: {
      y: {
        formatter: (val: number) =>
          Math.round(val / 1000).toLocaleString("ko-kr") + "㎿h",
        title: {
          formatter: (seriesName: string) => seriesName,
        },
      },
    },
    labels: ["주택용", "일반용", "산업용", "기타"],
    legend: {
      position: "bottom" as const,
      horizontalAlign: "center" as const,
      itemMargin: {
        horizontal: 10,
        vertical: 10,
      },
    },
  };

  const series =
    elecData == undefined
      ? [25, 25, 25, 25]
      : [
          Number(elecData?.elec[0]._sum.type_residential),
          Number(elecData?.elec[0]._sum.type_general),
          Number(elecData?.elec[0]._sum.type_industrial),
          Number(elecData?.elec[0]._sum.type_other),
        ];

  return (
    <div className="mr-[-4vw] 2xl:mr-0">
      <ApexChart
        type="donut"
        options={option}
        series={series}
        width={isMobile ? "350px" : "400px"}
      />
    </div>
  );
}

export function DonutChart__gas({ isMobile }: ChartProps) {
  const { data: gasData } = useSWR<DonutResponse>(`region/api`, fetcher);
  const option = {
    chart: {
      fontFamily: "__Inter_e66fe9",
    },
    colors: ["#D30045", "#FEA840", "#9AD17D", "#BC997B"],
    plotOptions: {
      pie: {
        donut: {
          labels: {
            show: true,
            total: {
              showAlways: true,
              show: true,
              label: "단위: m²",
              formatter: function () {
                // console.log(w)
                return "가스";
              },
            },
          },
        },
      },
    },
    tooltip: {
      y: {
        formatter: (val: number) => val.toLocaleString("ko-kr") + "m²",
        title: {
          formatter: (seriesName: string) => seriesName,
        },
      },
    },
    labels: ["주택용", "일반용", "산업용", "기타"],
    legend: {
      position: "bottom" as const,
      horizontalAlign: "center" as const,
      itemMargin: {
        horizontal: 10,
        vertical: 10,
      },
    },
  };

  const series =
    gasData == undefined
      ? [25, 25, 25, 25]
      : [
          Number(gasData?.gas[0]._sum.type_residential),
          Number(gasData?.gas[0]._sum.type_general),
          Number(gasData?.gas[0]._sum.type_industrial),
          Number(gasData?.gas[0]._sum.type_other),
        ];

  return (
    <>
      <ApexChart
        type="donut"
        options={option}
        series={series}
        width={isMobile ? "350px" : "400px"}
      />
    </>
  );
}

export function StackedColumnChart__c02__jeonbuk({ isMobile }: ChartProps) {
  const option = {
    chart: {
      fontFamily: "__Inter_e66fe9",
      stacked: true,
      toolbar: {
        show: isMobile ? false : true,
      },
      zoom: {
        enabled: isMobile ? false : true,
      },
    },
    colors: ["#FF6640", "#D30045", "#FEA840", "#9AD17D", "#BC997B"],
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
      formatter: function (val: number, { dataPointIndex, w }: any) {
        return val == w.globals.stackedSeriesTotals[dataPointIndex]
          ? Math.round(val).toLocaleString("ko-kr")
          : Math.round(
              (val / w.globals.stackedSeriesTotals[dataPointIndex]) * 100
            ) + "%";
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: isMobile ? 5 : 10,
        dataLabels: {
          total: {
            enabled: isMobile ? false : true,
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
        "2010",
        "2011",
        "2012",
        "2013",
        "2014",
        "2015",
        "2016",
        "2017",
        "2018",
        "2019",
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
      name: "제조/건설",
      data: [
        2358.345871, 2546.382233, 1989.365758, 1952.970202, 1961.236242,
        1711.438916, 1830.104737, 1686.046547, 2110.868171, 1895.757608,
      ],
    },
    {
      name: "건물",
      data: [
        1862.674094, 1853.629273, 1796.908156, 1701.450571, 1657.64705,
        1937.347027, 2070.492488, 2238.504757, 2163.790364, 1893.362812,
      ],
    },
    {
      name: "수송",
      data: [
        3639.555259, 3694.027268, 3730.51044, 3890.882063, 3948.29739,
        4334.428424, 4603.187406, 4691.693621, 4672.319249, 4728.561192,
      ],
    },
    {
      name: "농·축산",
      data: [
        2825.459424, 2848.852531, 2803.23927, 2758.211064, 2759.515706,
        2732.17945, 2726.179445, 2774.236029, 2820.989665, 2805.362969,
      ],
    },
    {
      name: "기타",
      data: [
        2570.17425, 4242.664192, 4626.277221, 4481.539107, 4223.042435,
        3424.420756, 3428.51266, 2955.820517, 3745.675612, 2568.914215,
      ],
    },
  ];

  return (
    <>
      <ApexChart type="bar" options={option} series={series} height="350px" />
    </>
  );
}

export function StackedColumnChart__c02__jeonju({ isMobile }: ChartProps) {
  const option = {
    chart: {
      fontFamily: "__Inter_e66fe9",
      stacked: true,
      toolbar: {
        show: isMobile ? false : true,
      },
      zoom: {
        enabled: isMobile ? false : true,
      },
    },
    colors: ["#FF6640", "#D30045", "#FEA840", "#9AD17D", "#BC997B"],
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
      formatter: function (val: number, { dataPointIndex, w }: any) {
        return val == w.globals.stackedSeriesTotals[dataPointIndex]
          ? Math.round(val).toLocaleString("ko-kr")
          : Math.round(
              (val / w.globals.stackedSeriesTotals[dataPointIndex]) * 100
            ) + "%";
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: isMobile ? 10 : 20,
        dataLabels: {
          total: {
            enabled: isMobile ? false : true,
            style: {
              fontSize: "13px",
              fontWeight: 900,
            },
          },
        },
      },
    },
    xaxis: {
      categories: ["2016", "2017", "2018", "2019", "2020"],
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
      name: "제조/건설",
      data: [522.38, 494.4, 504.66, 483.16, 455.23],
    },
    {
      name: "건물/농·축산",
      data: [787.43, 954.66, 874.09, 663.03, 661.91],
    },
    {
      name: "수송",
      data: [1368.02, 1398.93, 1376.51, 1354.37, 1305.82],
    },
    {
      name: "폐기물",
      data: [374, 374.37, 406.75, 308.62, 313.09],
    },
    {
      name: "기타",
      data: [54.68, 49.88, 58.15, 54.81, 53.63],
    },
  ];

  return (
    <>
      <ApexChart type="bar" options={option} series={series} height="350px" />
    </>
  );
}

export function StackedAreaChart__kpxEnergySource({ isMobile }: ChartProps) {
  const [data, setData] = useState<KpxEnergySourceType>();
  const [isLoading, setLoading] = useState(true);
  const date = () => {
    const today = new Date();
    const yesterday = new Date(today.setDate(today.getDate() - 1));
    const year = yesterday.getFullYear();
    const month =
      yesterday.getMonth() < 9
        ? String(today.getMonth() + 1).padStart(2, "0")
        : today.getMonth() + 1;
    const date =
      yesterday.getDate() < 10
        ? String(today.getDate()).padStart(2, "0")
        : today.getDate();
    return `${year}${month}${date}`;
  };
  useEffect(() => {
    fetch(
      `https://apis.data.go.kr/B552115/PwrAmountByGen/getPwrAmountByGen?serviceKey=${
        process.env.NEXT_PUBLIC_API_KEY_PUBLIC_DATA
      }&pageNo=1&numOfRows=287&dataType=json&baseDate=${date()}`
    )
      .then((res) => res.json())
      .then((json) => {
        setData(json.response.body.items);
        setLoading(false);
      });
  }, []);
  const option = {
    chart: {
      fontFamily: "__Inter_e66fe9",
      stacked: true,
      toolbar: {
        show: isMobile ? false : true,
      },
      zoom: {
        enabled: isMobile ? false : true,
      },
    },
    colors: ["#FF6640", "#D30045", "#FEA840", "#9AD17D", "#BC997B"],
    dataLabels: {
      enabled: false,
    },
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
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 10,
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
      categories: data?.item.map((item) => item.baseDatetime.slice(8, 10)),
      tickAmount: 7,
      labels: {
        rotate: 0,
      },
    },
    yaxis: {
      min: 0,
      labels: {
        show: isMobile ? false : true,
      },
    },
    legend: {
      itemMargin: {
        horizontal: 10,
        vertical: 10,
      },
    },
    fill: {
      type: "gradient",
      gradient: {
        opacityFrom: 1,
        opacityTo: 0.5,
      },
      colors: ["#FFA38C", "#E4668F", "#FECB8C", "#C2E3B1", "#D7C2AF"],
    },
    tooltip: {
      x: {
        formatter: (index: number) =>
          data?.item[index - 1].baseDatetime.slice(8, 10) +
          "시 " +
          data?.item[index - 1].baseDatetime.slice(10, 12) +
          "분",
      },
      y: {
        formatter: (data: number) => data.toLocaleString("ko-kr"),
      },
    },
  };

  const series = [
    {
      name: "원자력",
      data: data?.item.map((item) => Math.round(item.fuelPwr4)) as number[],
    },
    {
      name: "유연탄",
      data: data?.item.map((item) => Math.round(item.fuelPwr3)) as number[],
    },
    {
      name: "신재생·태양광",
      data: data?.item.map((item) =>
        Math.round(item.fuelPwr8 + item.fuelPwr9)
      ) as number[],
    },
    {
      name: "가스",
      data: data?.item.map((item) => Math.round(item.fuelPwr6)) as number[],
    },
    {
      name: "기타",
      data: data?.item.map((item) =>
        Math.round(
          item.fuelPwr1 + item.fuelPwr2 + item.fuelPwr5 + item.fuelPwr7
        )
      ) as number[],
    },
  ];

  return (
    <>
      {!isLoading ? (
        <ApexChart
          type="area"
          options={option}
          series={series}
          height="350px"
        />
      ) : (
        ""
      )}
    </>
  );
}

export function LineChart__kpxRealtime() {
  const { data: kpxData } = useSWR(
    `https://openapi.kpx.or.kr/openapi/sukub5mToday/getSukub5mToday?serviceKey=${process.env.NEXT_PUBLIC_API_KEY_PUBLIC_DATA}`,
    fetcher
  );
  console.log(kpxData);
  const option = {
    chart: {
      fontFamily: "__Inter_e66fe9",
      stacked: true,
      toolbar: {
        show: true,
      },
      zoom: {
        enabled: true,
      },
    },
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
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 10,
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
        "2010",
        "2011",
        "2012",
        "2013",
        "2014",
        "2015",
        "2016",
        "2017",
        "2018",
        "2019",
      ],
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
  };

  const series = [
    {
      name: "오늘",
      data: [44, 55, 41, 67, 22, 43, 44, 55, 41, 67],
    },
    {
      name: "어제",
      data: [11, 17, 15, 15, 21, 14, 11, 17, 15, 15],
    },
  ];

  return (
    <>
      <ApexChart type="line" options={option} series={series} height="350px" />
    </>
  );
}

export function BarChart__placeConsumption({
  series2021,
  series2022,
  isMobile,
}: BarChart__placeConsumptionProps) {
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
    colors: ["#ebe0e0", "#e6233a"],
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
      name: "2021년",
      data: series2021,
    },
    {
      name: "2022년",
      data: series2022,
    },
  ];

  return (
    <>
      <ApexChart type="bar" options={option} series={series} height="350px" />
    </>
  );
}

export function LineChart__placeSummerWinter({
  seriesSummer,
  seriesWinter,
  isMobile,
}: LineChart__placeSummerWinterProps) {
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
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 10,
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
      categories: isMobile
        ? [
            "21.06·12",
            "21.07·12",
            "21.08·02",
            "22.06·12",
            "22.07·01",
            "22.08·02",
          ]
        : [
            "21년 6월 / 12월",
            "21년 7월 / 1월",
            "21년 8월 / 2월",
            "22년 6월 / 12월",
            "22년 7월 / 1월",
            "22년 8월 / 2월",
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
      y: {
        formatter: (data: number) => Math.round(data).toLocaleString("ko-kr"),
      },
    },
  };

  const series = [
    {
      name: "여름 [6, 7, 8월]",
      data: seriesSummer,
    },
    {
      name: "겨울 [12, 1, 2월]",
      data: seriesWinter,
    },
  ];

  return (
    <>
      <ApexChart type="line" options={option} series={series} height="350px" />
    </>
  );
}

export function BarLineChart__solarSupplied({ isMobile }: ChartProps) {
  const { data: solarData } = useSWR<SolarChartResponse>(`/solar/api`, fetcher);
  const years = solarData?.solarSumList.map((item) => item.install_year);
  const solarCounts = solarData?.solarSumList.map((item) => item._count.id);
  const solarVolumes = solarData?.solarSumList.map((item) =>
    Math.round(item._sum.volume / 1000)
  );
  const option = {
    chart: {
      toolbar: {
        show: isMobile ? false : true,
      },
      zoom: {
        enabled: isMobile ? false : true,
      },
    },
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
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: isMobile ? 1 : 3,
        dataLabels: {
          total: {
            enabled: true,
            style: {
              fontSize: "12px",
              fontWeight: 900,
            },
          },
        },
      },
    },
    xaxis: {
      categories: isMobile
        ? years?.map((item) => String(item).slice(2, 4))
        : (years as number[]),
    },
    yaxis: [
      {
        labels: {
          show: isMobile ? false : true,
        },
        seriesName: "발전용량",
        opposite: true,
        min: 0,
        max: 800,
      },
      {
        labels: {
          show: isMobile ? false : true,
        },
        seriesName: "보급수량",
        min: 0,
        max: 100,
      },
    ],
    legend: {
      itemMargin: {
        horizontal: 10,
        vertical: 10,
      },
    },
    fill: {
      opacity: 1,
    },
    markers: {
      size: 0,
    },
  };

  const series = [
    {
      name: "보급수량",
      type: "bar",
      data:
        solarData == undefined ? [0, 0, 0, 0, 0] : (solarCounts as number[]),
    },
    {
      name: "발전용량",
      type: "line",
      data:
        solarData == undefined ? [0, 0, 0, 0, 0] : (solarVolumes as number[]),
    },
  ];

  return (
    <>
      <ApexChart type="line" options={option} series={series} height="350px" />
    </>
  );
}
