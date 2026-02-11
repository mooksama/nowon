"use client";
import Image from "next/image";
import day from "public/images/weather/day.svg";
import cloudyDay from "public/images/weather/cloudy-day.svg";
import cloudy from "public/images/weather/cloudy.svg";
import rainy from "public/images/weather/rainy.svg";
import snowy from "public/images/weather/snowy.svg";

import { useEffect, useState } from "react";

export default function Weather() {
  const today = new Date();
  const year = today.getFullYear();
  const month =
    today.getMonth() < 9
      ? String(today.getMonth() + 1).padStart(2, "0")
      : today.getMonth() + 1;
  const date =
    today.getDate() < 10
      ? String(today.getDate()).padStart(2, "0")
      : today.getDate();
  const hour =
    today.getHours() - 1 == -1
      ? "23"
      : today.getHours() - 1 < 10
      ? String(today.getHours() - 1).padStart(2, "0")
      : today.getHours() - 1;
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayDate =
    yesterday.getDate() < 10
      ? String(yesterday.getDate()).padStart(2, "0")
      : yesterday.getDate();
  const YYYYMMDD =
    hour == "23" ? `${year}${month}${yesterdayDate}` : `${year}${month}${date}`;
  const [weather, setWeather] = useState([
    { category: "SKY", fcstValue: "1" },
    { category: "PTY", fcstValue: "0" },
    { category: "T1H", fcstValue: "20" },
    { category: "REH", fcstValue: "60" },
  ]);
  const [isLoading, setLoading] = useState(true);
  useEffect(() => {
    fetch(
      `https://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getUltraSrtFcst?serviceKey=${process.env.NEXT_PUBLIC_API_KEY_PUBLIC_DATA}&pageNo=1&numOfRows=1000&dataType=json&ftype="VSRT"&base_date=${YYYYMMDD}&base_time=${hour}30&nx=63&ny=89`
    )
      .then((res) => res.json())
      .then((json) => {
        // console.log(json, YYYYMMDD, hour);
        setWeather(json.response.body.items.item);
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const statusSky = weather.filter((item: any) => item.category == "SKY")[0][
    "fcstValue"
  ];
  const statusRain = weather.filter((item: any) => item.category == "PTY")[0][
    "fcstValue"
  ];
  const statusTemperature = weather.filter(
    (item: any) => item.category == "T1H"
  )[0]["fcstValue"];
  const statusHumidity = weather.filter(
    (item: any) => item.category == "REH"
  )[0]["fcstValue"];

  return (
    <div className="flex items-center gap-[5px]">
      {!isLoading ? (
        <>
          <Image
            src={
              statusRain == "1" || statusRain == "5"
                ? rainy
                : statusRain == "2" ||
                  statusRain == "3" ||
                  statusRain == "6" ||
                  statusRain == "7"
                ? snowy
                : statusSky == "1"
                ? day
                : statusSky == "3"
                ? cloudyDay
                : statusSky == "4"
                ? cloudy
                : ""
            }
            alt="날씨"
            className="mr-[-10px]"
          />
          <div>
            <div className="text-[14px] text-[#5e5e5e]">전라북도 전주시</div>
            <div className="text-[14px] text-[#3e3e3e]">
              <span className="text-[#D30045]">{statusTemperature}℃</span> /
              습도 {statusHumidity}%
            </div>
          </div>
        </>
      ) : (
        ""
      )}
    </div>
  );
}
