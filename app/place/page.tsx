"use client";

import {
  BarChart__Daily,
  BarChart__Day,
  BarChart__Monthly,
} from "@/components/Chart";
import ChartArticle from "@/components/ChartArticle";
import { KakaoMap } from "@/components/KakaoMap";
import { useIsMobile } from "@/libs/client/useIsMobile";
import {
  fetcher,
  formatKoreanUnit,
  formatNumberWithPoint,
} from "@/libs/client/utils";
import { PlaceResponse } from "@/types";
import { Place, PlaceSearched } from "@/types/index";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "next/navigation";
import useSWR from "swr";

export default function Place() {
  const isMobile = useIsMobile();
  const { register, handleSubmit } = useForm();
  const [type, setType] = useState(0);
  const [dong, setDong] = useState(0);
  const [keyword, setKeyword] = useState("");
  const [debouncedKeyword, setDebouncedKeyword] = useState("");

  const gridBodyRef = useRef<HTMLUListElement>(null);
  const gridItemRef = useRef<HTMLLIElement[]>([]);

  const [gridItemId, setGridItemId] = useState<string>("0135132461");
  const getGridItemId = (value: string) => {
    setGridItemId(value);
  };

  const { data, isLoading } = useSWR<PlaceResponse>(
    `/place/api?type=${type}&dong=${dong}&keyword=${debouncedKeyword}&target=${gridItemId}`,
    fetcher
  );

  const searchParams = useSearchParams();

  const onChange = (value: any) => {
    setType(value.type);
    setDong(value.dong);
  };
  const keywordInputRef = useRef<HTMLInputElement>(null);
  const handleInputSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
  };
  function onChangeKeyword(e: React.ChangeEvent<HTMLInputElement>) {
    const {
      target: { value },
    } = e;
    setKeyword(value);
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      return setDebouncedKeyword(keyword);
    }, 400);
    return () => {
      clearTimeout(timer);
    };
  }, [keyword]);

  useEffect(() => {
    const target = searchParams.get("target");
    if (!target) return;
    setGridItemId(target);
  }, [searchParams]);

  return (
    <main className="flex px-[6vw] my-[4vw] sm:gap-[48px] sm:px-[96px] sm:my-[30px] mt-[27.5vw] sm:mt-[110px] justify-center">
      <section className="flex-none w-[100%] sm:w-[45vw] h-auto sm:min-w-[622px]">
        <article>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-[3vw] sm:mb-[12px]">
            <h2 className="text-[4.5vw] sm:text-[20px] font-bold text-[#3e3e3e]">
              노원구 시설별 정보
            </h2>
            <h5 className="text-[3.5vw] sm:text-[16px] text-[#5e5e5e]">
              2026년 기준, 단위 : ㎿h
            </h5>
          </div>
          {!isMobile && <hr />}
          <div className="flex justify-between gap-[10px] my-[20px]">
            <form
              onChange={handleSubmit(onChange)}
              onSubmit={handleInputSubmit}
              className="sm:flex justify-between sm:w-[45vw] h-auto sm:min-w-[622px]"
            >
              <fieldset disabled={isLoading ? true : false}>
                <div className="flex gap-[2.5vw] sm:gap-[10px]">
                  <div className="flex">
                    <div className="px-[3vw] py-[2.5vw] text-[3.25vw] sm:px-[15px] sm:py-[10px] sm:text-[14px] border-[1px] border-[#e5e5e5] mr-[-1px] text-[#5e5e5e] bg-[#fafafa]">
                      분류
                    </div>
                    <div className="relative">
                      <select
                        {...register("type")}
                        className="pl-[3.5vw] pr-[8.75vw] py-[2.5vw] text-[3.5vw] sm:pl-[15px] sm:pr-[35px] sm:py-[10px] sm:text-[14px] border-[1px] border-[#e5e5e5] text-[#3e3e3e] outline outline-transparent appearance-none cursor-pointer bg-white"
                      >
                        <option value={0}>전체</option>
                        <option value={"문화집회"}>문화집회</option>
                        <option value={"주민센터"}>주민센터</option>
                        <option value={"보건소"}>보건소</option>
                        <option value={"커뮤니티"}>커뮤니티</option>
                        <option value={"노유자"}>노유자</option>
                        <option value={"카페"}>카페</option>
                        <option value={"체육"}>체육</option>
                      </select>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="w-[14px] h-[14px] absolute top-[15px] right-[15px] pointer-events-none"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="flex">
                    <div className="px-[3vw] py-[2.5vw] text-[3.25vw] sm:px-[15px] sm:py-[10px] sm:text-[14px] border-[1px] border-[#e5e5e5] mr-[-1px] text-[#5e5e5e] bg-[#fafafa]">
                      동
                    </div>
                    <div className="relative">
                      <select
                        {...register("dong")}
                        className="pl-[3.5vw] pr-[8.75vw] py-[2.5vw] text-[3.5vw] sm:pl-[15px] sm:pr-[35px] sm:py-[10px] sm:text-[14px] border-[1px] border-[#e5e5e5] text-[#3e3e3e] outline outline-transparent appearance-none cursor-pointer bg-white"
                      >
                        <option value={0}>전체</option>
                        <option value={"공릉동"}>공릉동</option>
                        <option value={"상계동"}>상계동</option>
                        <option value={"월계동"}>월계동</option>
                        <option value={"중계동"}>중계동</option>
                        <option value={"하계동"}>하계동</option>
                      </select>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="w-[14px] h-[14px] absolute top-[15px] right-[15px] pointer-events-none"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </fieldset>
              <div className="flex mt-[2.5vw] sm:mt-0">
                <div className="px-[3vw] py-[2.5vw] text-[3.25vw] sm:px-[15px] sm:py-[10px] sm:text-[14px] border-[1px] border-[#e5e5e5] mr-[-1px] text-[#5e5e5e] bg-[#fafafa]">
                  검색
                </div>
                <div className="relative">
                  <input
                    ref={keywordInputRef}
                    className="pl-[3.5vw] pr-[8.75vw] py-[2.5vw] text-[3.5vw] sm:pl-[15px] sm:pr-[35px] sm:py-[10px] sm:text-[14px] text-[#3e3e3e] border-[1px] border-[#e5e5e5] outline outline-transparent w-[100%] sm:min-w-[200px] sm:w-[15vw]"
                    onChange={onChangeKeyword}
                  />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="absolute w-[5vw] h-[5vw] right-[3.75vw] top-[3vw] sm:w-[20px] sm:h-[20px] sm:right-[15px] sm:top-[12px] text-[#5e5e5e] pointer-events-none"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                    />
                  </svg>
                </div>
              </div>
            </form>
          </div>
          <div className="grid grid-cols-[50%_50%] text-center pl-[3.75vw] py-[2.5vw] text-[3.25vw] sm:px-[15px] sm:py-[10px] sm:text-[14px] text-[#5e5e5e] bg-[#fafafa] border-[1px] border-[#e5e5e5]">
            <span className="text-left">시설명</span>
            <span className="text-left">주소</span>
          </div>
          <ul
            className="box-border mb-[12vw] min-h-[55vw] max-h-[55.1vw] sm:mb-[60px] sm:min-h-[223px] sm:max-h-[224px] overflow-x-hidden overflow-y-scroll"
            ref={gridBodyRef}
          >
            {data?.list.map((place: PlaceSearched, index: number) => (
              <li
                key={place.cust_no}
                ref={(ref) => (gridItemRef.current[index] = ref!)}
                className={`box-border border-b-[1px] border-[#e5e5e5] ${
                  place.cust_no == gridItemId ? `bg-[#3D62AD10]` : null
                } cursor-pointer`}
                onClick={() => {
                  getGridItemId(place.cust_no);
                  if (place.cust_no == gridItemId) return;
                  gridBodyRef.current?.scroll({
                    top:
                      gridItemRef.current[index].getBoundingClientRect()
                        .height *
                        index >
                      gridBodyRef.current.scrollHeight -
                        gridBodyRef.current.clientHeight
                        ? gridBodyRef.current.scrollHeight -
                          gridBodyRef.current.clientHeight
                        : gridItemRef.current[index].getBoundingClientRect()
                            .height * index,
                    behavior: "smooth",
                  });
                }}
              >
                <div className="grid grid-cols-[50%_50%] text-center pl-[3.75vw] py-[3.75vw] sm:pl-[15px] sm:py-[15px] text-[#3e3e3e] items-center">
                  <span className="text-left text-[3.75vw] sm:text-[16px]">
                    {isMobile ? place.cust_name.slice(0, 12) : place.cust_name}
                    {isMobile && place.cust_name.length > 12 ? "..." : null}
                  </span>
                  <span className="text-left text-[3.75vw] sm:text-[16px]">
                    {isMobile
                      ? place.address
                      : `서울특별시 노원구 ${place.address}`}
                    {isMobile && place.cust_name.length > 15 ? "..." : null}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </article>
        <article>
          <div className="flex items-end justify-between mb-[4.5vw] sm:mb-[20px]">
            <h2 className="text-[4.5vw] sm:text-[20px] font-bold text-[#3e3e3e]">
              {data?.target.targeting.cust_name
                ? `${data?.target.targeting.cust_name} 상세 정보`
                : "노원구 시설 상세 정보"}
            </h2>
          </div>
          <KakaoMap
            data={data?.target.targeting}
            pinType="place"
            init={{
              height: "250px",
              pinWidth: 70,
              level: 4,
              latitude: 37.63896,
              longitude: 127.0663,
            }}
          />
          <div className="grid sm:grid-cols-7 grid-cols-3 gap-y-[2vw] sm:gap-y-0 my-[4.5vw] sm:my-[20px]">
            <div className="flex flex-col justify-center items-center text-center gap-[3px] text-[#3e3e3e]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-zap-icon lucide-zap"
              >
                <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
              </svg>
              <span className="text-[3.5vw] sm:text-[14px]">계약전력</span>
              <span className="text-[3.5vw] sm:text-[14px] text-[#3D62AD] font-bold">
                {data?.target.targeting.contract_power == null
                  ? "-"
                  : data.target.targeting.contract_power}
                ㎸
              </span>
            </div>
            <div className="flex flex-col justify-center items-center text-center gap-[3px] text-[#3e3e3e]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-navigation2-icon lucide-navigation-2"
              >
                <polygon points="12 2 19 21 12 17 5 21 12 2" />
              </svg>
              <span className="text-[3.5vw] sm:text-[14px]">최대수요</span>
              <span className="text-[3.5vw] sm:text-[14px] text-[#3D62AD] font-bold">
                {data?.target.targeting.max_demand_power == null
                  ? "-"
                  : data.target.targeting.max_demand_power}
                ㎸
              </span>
            </div>
            <div className="flex flex-col justify-center items-center text-center gap-[3px] text-[#3e3e3e]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-solar-panel-icon lucide-solar-panel"
              >
                <path d="M11 2h2" />
                <path d="m14.28 14-4.56 8" />
                <path d="m21 22-1.558-4H4.558" />
                <path d="M3 10v2" />
                <path d="M6.245 15.04A2 2 0 0 1 8 14h12a1 1 0 0 1 .864 1.505l-3.11 5.457A2 2 0 0 1 16 22H4a1 1 0 0 1-.863-1.506z" />
                <path d="M7 2a4 4 0 0 1-4 4" />
                <path d="m8.66 7.66 1.41 1.41" />
              </svg>

              <span className="text-[3.5vw] sm:text-[14px]">태양광</span>
              <span className="text-[3.5vw] sm:text-[14px] text-[#3D62AD] font-bold">
                {data?.target.targeting.solar_capa == null
                  ? "-"
                  : data.target.targeting.solar_capa}
                ㎸
              </span>
            </div>
            <div className="flex flex-col justify-center items-center text-center gap-[3px] text-[#3e3e3e]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-sun-icon lucide-sun"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>

              <span className="text-[3.5vw] sm:text-[14px]">여름최고</span>
              <span className="text-[3.5vw] sm:text-[14px] text-[#3D62AD] font-bold">
                월{" "}
                {data?.target.targeting.max_summer == null
                  ? "-"
                  : formatKoreanUnit(data.target.targeting.max_summer)}
                ㎾h
              </span>
            </div>
            <div className="flex flex-col justify-center items-center text-center gap-[3px] text-[#3e3e3e]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-snowflake-icon lucide-snowflake"
              >
                <path d="m10 20-1.25-2.5L6 18" />
                <path d="M10 4 8.75 6.5 6 6" />
                <path d="m14 20 1.25-2.5L18 18" />
                <path d="m14 4 1.25 2.5L18 6" />
                <path d="m17 21-3-6h-4" />
                <path d="m17 3-3 6 1.5 3" />
                <path d="M2 12h6.5L10 9" />
                <path d="m20 10-1.5 2 1.5 2" />
                <path d="M22 12h-6.5L14 15" />
                <path d="m4 10 1.5 2L4 14" />
                <path d="m7 21 3-6-1.5-3" />
                <path d="m7 3 3 6h4" />
              </svg>

              <span className="text-[3.5vw] sm:text-[14px]">겨울최고</span>
              <span className="text-[3.5vw] sm:text-[14px] text-[#3D62AD] font-bold">
                월{" "}
                {data?.target.targeting.max_winter == null
                  ? "-"
                  : formatKoreanUnit(data.target.targeting.max_winter)}
                ㎾h
              </span>
            </div>
            <div className="flex flex-col justify-center items-center text-center gap-[3px] text-[#3e3e3e]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-calendar1-icon lucide-calendar-1"
              >
                <path d="M11 14h1v4" />
                <path d="M16 2v4" />
                <path d="M3 10h18" />
                <path d="M8 2v4" />
                <rect x="3" y="4" width="18" height="18" rx="2" />
              </svg>

              <span className="text-[3.5vw] sm:text-[14px]">월평균요금</span>
              <span className="text-[3.5vw] sm:text-[14px] text-[#3D62AD] font-bold">
                {data?.target.targeting.pay_month_avg == null
                  ? "-"
                  : formatKoreanUnit(data.target.targeting.pay_month_avg)}
                원
              </span>
            </div>
            <div className="flex flex-col justify-center items-center text-center gap-[3px] text-[#3e3e3e]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-goal-icon lucide-goal"
              >
                <path d="M12 13V2l8 4-8 4" />
                <path d="M20.561 10.222a9 9 0 1 1-12.55-5.29" />
                <path d="M8.002 9.997a5 5 0 1 0 8.9 2.02" />
              </svg>

              <span className="text-[3.5vw] sm:text-[14px]">연절감목표</span>
              <span className="text-[3.5vw] sm:text-[14px] text-[#3D62AD] font-bold">
                {data?.target.targeting.pay_month_save == null
                  ? "-"
                  : formatKoreanUnit(data.target.targeting.pay_month_save)}
                원
              </span>
            </div>
          </div>

          <table className="w-[100%] border-r-[1px] border-t-[1px] border-[#d8d8d8] text-center text-[15px] mb-[50px]">
            <tbody>
              <tr>
                <th className="p-[2vw] pt-[2.5vw] sm:p-[8px] sm:pt-[10px] w-[15%] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  건물명
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] w-[35%] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {data?.target.targeting.cust_name}
                </td>
                <th className="p-[2vw] pt-[2.5vw] sm:p-[8px] sm:pt-[10px] w-[15%] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  시설명
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] w-[35%] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {data?.target.targeting.building_name}
                </td>
              </tr>
              <tr>
                <th className="p-[2vw] pt-[2.5vw] sm:p-[8px] sm:pt-[10px] w-[15%] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  분류
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] w-[35%] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {data?.target.targeting.type}
                </td>
                <th className="p-[2vw] pt-[2.5vw] sm:p-[8px] sm:pt-[10px] w-[15%] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  생애분류
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] w-[35%] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {data?.target.targeting.life_classification}
                </td>
              </tr>
              <tr>
                <th className="p-[2vw] pt-[2.5vw] sm:p-[8px] sm:pt-[10px] w-[15%] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  대지면적
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] w-[35%] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {formatNumberWithPoint(
                    Number(data?.target.targeting.site_area)
                  )}
                  ㎡
                </td>
                <th className="p-[2vw] pt-[2.5vw] sm:p-[8px] sm:pt-[10px] w-[15%] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  연면적
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] w-[35%] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {formatNumberWithPoint(
                    Number(data?.target.targeting.total_floor_area)
                  )}
                  ㎡
                </td>
              </tr>
              <tr>
                <th className="p-[2vw] pt-[2.5vw] sm:p-[8px] sm:pt-[10px] w-[15%] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  건축면적
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] w-[35%] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {formatNumberWithPoint(
                    Number(data?.target.targeting.building_area)
                  )}
                  ㎡
                </td>
                <th className="p-[2vw] pt-[2.5vw] sm:p-[8px] sm:pt-[10px] w-[15%] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  용적률면적
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] w-[35%] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {formatNumberWithPoint(
                    Number(data?.target.targeting.floor_area_ratio)
                  )}
                  ㎡
                </td>
              </tr>
              <tr>
                <th className="p-[2vw] pt-[2.5vw] sm:p-[8px] sm:pt-[10px] w-[15%] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  구조
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] w-[35%] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {data?.target.targeting.structure_type}
                </td>
                <th className="p-[2vw] pt-[2.5vw] sm:p-[8px] sm:pt-[10px] w-[15%] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  용도
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] w-[35%] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {data?.target.targeting.building_use}
                </td>
              </tr>
              <tr>
                <th className="p-[2vw] pt-[2.5vw] sm:p-[8px] sm:pt-[10px] w-[15%] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  층수
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] w-[35%] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {data?.target.targeting.floor_count}
                </td>
                <th className="p-[2vw] pt-[2.5vw] sm:p-[8px] sm:pt-[10px] w-[15%] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  지붕
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] w-[35%] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {data?.target.targeting.roof_type}
                </td>
              </tr>
            </tbody>
          </table>
        </article>
        <ChartArticle
          title="하루 전력소비량 비교"
          auxInfo="단위 : ㎾h"
          isMultiChart={false}
        >
          <BarChart__Day
            seriesDaily={
              data?.target?.targeting?.power_data?.[0]
                ? Object.entries(data.target.targeting.power_data[0])
                    .filter(([key]) => key.startsWith("h"))
                    .map(([, value]) => (value == null ? 0 : Number(value)))
                : []
            }
            date={
              data?.target?.targeting?.power_data?.[0]
                ? Object.entries(data.target.targeting.power_data[0])
                    .filter(([key]) => key.startsWith("d"))
                    .map(([, value]) => value.slice(0, 10))
                    .join(", ")
                : ""
            }
            isMobile={isMobile}
          />
        </ChartArticle>
        <ChartArticle
          title={`${new Date().getMonth() + 1}월 일간 전력소비량 비교`}
          auxInfo="단위 : ㎾h"
          isMultiChart={false}
        >
          <BarChart__Daily
            seriesLastYear={
              data?.target?.yoyDaily.map((v) => Number(v.lastYear)) ?? []
            }
            seriesThisYear={
              data?.target?.yoyDaily.map((v) => Number(v.thisYear)) ?? []
            }
            days={data?.target?.yoyDaily.map((v) => v.day) ?? []}
            isMobile={isMobile}
          />
        </ChartArticle>
        <ChartArticle
          title="월별 전력소비량 비교"
          auxInfo="단위 : ㎾h"
          isMultiChart={false}
        >
          <BarChart__Monthly
            seriesLastYear={
              data?.target.yoyMonthly.map((d) => Number(d.lastYear)) ?? []
            }
            seriesThisYear={
              data?.target.yoyMonthly.map((d) => Number(d.thisYear)) ?? []
            }
            isMobile={isMobile}
          />
        </ChartArticle>
      </section>
    </main>
  );
}
