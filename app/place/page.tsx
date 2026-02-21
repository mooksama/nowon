"use client";

import {
  BarChart__placeConsumption,
  LineChart__placeSummerWinter,
} from "@/components/Chart";
import ChartArticle from "@/components/ChartArticle";
import { KakaoMap } from "@/components/KakaoMap";
import Rank from "@/components/Rank";
import RightView from "@/components/RightView";
import { useIsMobile } from "@/libs/client/useIsMobile";
import { calculateCashback, fetcher } from "@/libs/client/utils";
import { ApartmentResponse } from "@/types";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import useSWR from "swr";

export default function Place() {
  const isMobile = useIsMobile();
  const { register, handleSubmit } = useForm();
  const [gu, setGu] = useState(0);
  const [dong, setDong] = useState(0);
  const [dongSelected, setDongSelected] = useState();
  const [dongListFiltered, setDongListFiltered] = useState<any[]>();
  const [keyword, setKeyword] = useState("");
  const [debouncedKeyword, setDebouncedKeyword] = useState("");

  const gridBodyRef = useRef<HTMLUListElement>(null);
  const gridItemRef = useRef<HTMLLIElement[]>([]);

  const [gridItemId, setGridItemId] = useState<number>(1);
  const getGridItemId = (value: number) => {
    setGridItemId(value);
  };
  const { data, isLoading } = useSWR<ApartmentResponse>(
    `/place/api?gu=${gu}&dong=${dong}&keyword=${debouncedKeyword}&target=${gridItemId}`,
    fetcher
  );
  const onChange = (value: any) => {
    setGu(value.gu);
    setDong(value.dong);
    setDongSelected(value.dong);
    if (value.gu == 0) {
      setDong(0);
    } else if (value.gu != gu) {
      setDong(0);
    }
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
  const targetConsumption2021 = data
    ? data.targeting.consumption
        .filter((item) => item.year == 2021)
        .map((item) => item.consumption)
    : [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  const targetConsumption2022 = data
    ? data.targeting.consumption
        .filter((item) => item.year == 2022)
        .map((item) => item.consumption)
    : [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  const targetConsumptionSummer = data
    ? data.targeting.consumption
        .filter((item) => item.month == 6 || item.month == 7 || item.month == 8)
        .map((item) => item.consumption)
    : [0, 0];
  const targetConsumptionWinter = data
    ? data.targeting.consumption
        .filter(
          (item) => item.month == 12 || item.month == 1 || item.month == 2
        )
        .map((item) => item.consumption)
    : [0, 0];
  const targetConsumptionCashbackPeriod2021 = data
    ? data.targeting.consumption.reduce((prev, cur) => {
        if (cur.year == 2021 && cur.month > 6 && cur.month < 12) {
          return (prev += cur.consumption);
        } else {
          return (prev += 0);
        }
      }, 0)
    : 0;
  const targetConsumptionCashbackPeriod2022 = data
    ? data.targeting.consumption.reduce((prev, cur) => {
        if (cur.year == 2022 && cur.month > 6 && cur.month < 12) {
          return (prev += cur.consumption);
        } else {
          return (prev += 0);
        }
      }, 0)
    : 0;
  const targetSavedConsumption = data
    ? targetConsumptionCashbackPeriod2021 - targetConsumptionCashbackPeriod2022
    : 0;

  useEffect(() => {
    const timer = setTimeout(() => {
      return setDebouncedKeyword(keyword);
    }, 400);
    return () => {
      clearTimeout(timer);
    };
  }, [keyword]);

  useEffect(() => {
    const dongFilterResult = data?.dongList.filter(
      (item) => String(item.gu) == String(gu)
    );
    setDongListFiltered(dongFilterResult);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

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
                        <option value={"미정"}>미정</option>
                        <option value={"미정"}>미정</option>
                        <option value={"미정"}>미정</option>
                        <option value={"미정"}>미정</option>
                        <option value={"미정"}>미정</option>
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
          <div className="grid grid-cols-[50%_50%] text-center px-[3.75vw] py-[2.5vw] text-[3.25vw] sm:px-[15px] sm:py-[10px] sm:text-[14px] text-[#5e5e5e] bg-[#fafafa] border-[1px] border-[#e5e5e5]">
            <span className="text-left">시설명</span>
            <span className="text-left">주소</span>
          </div>
          <ul
            className="box-border mb-[12vw] min-h-[55vw] max-h-[55.1vw] sm:mb-[60px] sm:min-h-[223px] sm:max-h-[224px] overflow-x-hidden overflow-y-scroll"
            ref={gridBodyRef}
          >
            {data?.searchedApartmentSorted.map((apartment, index) => (
              <li
                key={apartment.id}
                ref={(ref) => (gridItemRef.current[index] = ref!)}
                className={`box-border border-b-[1px] border-[#e5e5e5] ${
                  apartment.id == gridItemId ? `bg-[#e6233a10]` : null
                } cursor-pointer`}
                onClick={() => {
                  getGridItemId(apartment.id);
                  if (apartment.id == gridItemId) return;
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
                <div className="grid grid-cols-[60%_20%_20%] sm:grid-cols-[46%_18%_18%_18%] text-center pl-[3.75vw] py-[3.75vw] sm:pl-[15px] sm:py-[15px] text-[#3e3e3e] items-center">
                  <div className="flex flex-col">
                    <span className="text-left text-[3.75vw] sm:text-[16px]">
                      {isMobile ? apartment.name.slice(0, 12) : apartment.name}
                      {isMobile && apartment.name.length > 12 ? "..." : null}
                    </span>
                    <span className="text-left text-[3.25vw] sm:text-[13px] text-[#7e7e7e]">
                      {isMobile
                        ? apartment.address.slice(8, 24)
                        : apartment.address}
                      {isMobile && apartment.name.length > 15 ? "..." : null}
                    </span>
                  </div>
                  {!isMobile && (
                    <span className="text-[3.75vw] sm:text-[16px]">
                      {apartment.contract == 1 ? "종합" : "단일"}
                    </span>
                  )}
                  <span className="text-[3.75vw] sm:text-[16px]">
                    {apartment.household.toLocaleString("ko-kr")}
                  </span>
                  <span className="text-[3.75vw] sm:text-[16px]">
                    {isMobile
                      ? `${String(apartment.use_date).slice(0, 4)}.${String(
                          apartment.use_date
                        ).slice(4, 6)}`
                      : `${String(apartment.use_date).slice(0, 4)}년 ${String(
                          apartment.use_date
                        ).slice(4, 6)}월`}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </article>
        <article>
          <div className="flex items-end justify-between mb-[4.5vw] sm:mb-[20px]">
            <h2 className="text-[4.5vw] sm:text-[20px] font-bold text-[#3e3e3e]">
              {data?.targeting.name
                ? `${data?.targeting.name} 상세 정보`
                : "노원구 시설 상세 정보"}
            </h2>
          </div>
          <KakaoMap
            data={data}
            pinType="place"
            init={{
              height: "250px",
              pinWidth: 70,
              level: 4,
              latitude: 35.8746536,
              longitude: 127.084017,
            }}
          />
          <table className="w-[100%] border-r-[1px] border-t-[1px] border-[#d8d8d8] text-center text-[15px] mb-[50px]">
            <tbody>
              <tr>
                <th className="p-[2vw] pt-[2.5vw] w-[30vw] sm:p-[8px] sm:pt-[10px] sm:w-[100px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  건물명
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {data?.targeting.name}
                </td>
                <th className="p-[2vw] pt-[2.5vw] w-[30vw] sm:p-[8px] sm:pt-[10px] sm:w-[100px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  시설명
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {data?.targeting.name}
                </td>
              </tr>
              <tr>
                <th className="p-[2vw] pt-[2.5vw] w-[30vw] sm:p-[8px] sm:pt-[10px] sm:w-[100px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  분류
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {isMobile
                    ? data?.targeting.address.slice(8)
                    : data?.targeting.address}
                </td>
                <th className="p-[2vw] pt-[2.5vw] w-[30vw] sm:p-[8px] sm:pt-[10px] sm:w-[100px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  생애분류
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {isMobile
                    ? data?.targeting.address.slice(8)
                    : data?.targeting.address}
                </td>
              </tr>
              <tr>
                <th className="p-[2vw] pt-[2.5vw] w-[30vw] sm:p-[8px] sm:pt-[10px] sm:w-[100px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  대지면적
                </th>
                <td className="p-[8px] pl-[15px] pt-[10px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {data ? String(data.targeting.use_date).slice(0, 4) : "-"}년{" "}
                  {data ? String(data.targeting.use_date).slice(4, 6) : "-"}월
                </td>
                <th className="p-[2vw] pt-[2.5vw] w-[30vw] sm:p-[8px] sm:pt-[10px] sm:w-[100px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  연면적
                </th>
                <td className="p-[8px] pl-[15px] pt-[10px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {data ? String(data.targeting.use_date).slice(0, 4) : "-"}년{" "}
                  {data ? String(data.targeting.use_date).slice(4, 6) : "-"}월
                </td>
              </tr>
              <tr>
                <th className="p-[2vw] pt-[2.5vw] w-[30vw] sm:p-[8px] sm:pt-[10px] sm:w-[100px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  건축면적
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {data?.targeting.household.toLocaleString("ko-kr")}
                </td>
                <th className="p-[2vw] pt-[2.5vw] w-[30vw] sm:p-[8px] sm:pt-[10px] sm:w-[100px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  용적률면적
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {data?.targeting.household.toLocaleString("ko-kr")}
                </td>
              </tr>
              <tr>
                <th className="p-[2vw] pt-[2.5vw] w-[30vw] sm:p-[8px] sm:pt-[10px] sm:w-[100px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  구조
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {data?.targeting.contract == 1 ? "종합계약" : "단일계약"}
                </td>
                <th className="p-[2vw] pt-[2.5vw] w-[30vw] sm:p-[8px] sm:pt-[10px] sm:w-[100px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  용도
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  {data?.targeting.contract == 1 ? "종합계약" : "단일계약"}
                </td>
              </tr>
              <tr>
                <th className="p-[2vw] pt-[2.5vw] w-[30vw] sm:p-[8px] sm:pt-[10px] sm:w-[100px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  층수
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  매월 {data?.targeting.meter_date}일
                </td>
                <th className="p-[2vw] pt-[2.5vw] w-[30vw] sm:p-[8px] sm:pt-[10px] sm:w-[100px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#5e5e5e] bg-[#fafafa]">
                  지붕
                </th>
                <td className="p-[2vw] pl-[3.75vw] pt-[2.5vw] text-[3.75vw] sm:p-[8px] sm:pl-[15px] sm:pt-[10px] sm:text-[16px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-left text-[#3e3e3e]">
                  매월 {data?.targeting.meter_date}일
                </td>
              </tr>
            </tbody>
          </table>
        </article>
        <ChartArticle
          title="월별 전력소비량 비교"
          auxInfo="단위 : ㎾h"
          isMultiChart={false}
        >
          <BarChart__placeConsumption
            series2021={targetConsumption2021}
            series2022={targetConsumption2022}
            isMobile={isMobile}
          />
        </ChartArticle>
        <ChartArticle
          title="여름겨울 전력소비 추이"
          auxInfo="단위 : ㎾h"
          isMultiChart={false}
        >
          <LineChart__placeSummerWinter
            seriesSummer={targetConsumptionSummer}
            seriesWinter={targetConsumptionWinter}
            isMobile={isMobile}
          />
        </ChartArticle>
      </section>
    </main>
  );
}
