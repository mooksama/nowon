"use client";

import RightView from "@/components/RightView";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import useSWR from "swr";
import Link from "next/link";
import { useIsMobile } from "@/libs/client/useIsMobile";
import { SolarResponse } from "@/types";
import { fetcher } from "@/libs/client/utils";
import { KakaoMap } from "@/components/KakaoMap";

export default function Solar() {
  const isMobile = useIsMobile();
  const { register, handleSubmit } = useForm();
  const [gu, setGu] = useState(0);
  const [type, setType] = useState(0);
  const [installYear, setInstallYear] = useState(2022);
  const { data, isLoading } = useSWR<SolarResponse>(
    `/solar/api?gu=${gu}&type=${type}&install_year=${installYear}`,
    fetcher
  );
  const gridBodyRef = useRef<HTMLUListElement>(null);
  const gridItemRef = useRef<HTMLLIElement[]>([]);

  const [gridItemId, setGridItemId] = useState<number | null>(null);
  const getGridItemId = (value: number) => {
    setGridItemId(value);
  };
  const AVERAGE_SUN_HOUR = 3.4;
  const onChange = (value: any) => {
    setGu(value.gu);
    setType(value.type);
    setInstallYear(value.install_year);
  };
  const beforeCountSum = data?.solarSumList.reduce((prev, cur) => {
    if (cur.install_year < 2017) {
      return (prev += Number(cur._count.id));
    } else {
      return (prev += 0);
    }
  }, 0);
  const afterCountSum = data?.solarSumList.reduce((prev, cur) => {
    if (cur.install_year >= 2017) {
      return (prev += Number(cur._count.id));
    } else {
      return (prev += 0);
    }
  }, 0);
  const beforeVolumeSum = data?.solarSumList.reduce((prev, cur) => {
    if (cur.install_year < 2017) {
      return (prev += Number(cur._sum.volume));
    } else {
      return (prev += 0);
    }
  }, 0);
  const afterVolumeSum = data?.solarSumList.reduce((prev, cur) => {
    if (cur.install_year >= 2017) {
      return (prev += Number(cur._sum.volume));
    } else {
      return (prev += 0);
    }
  }, 0);
  const beforeSolarType1 = data?.solarTypeList.reduce((prev, cur) => {
    if (cur.type == 1 && cur.install_year < 2017) {
      return (prev += Number(cur._count.id));
    } else {
      return (prev += 0);
    }
  }, 0);
  const afterSolarType1 = data?.solarTypeList.reduce((prev, cur) => {
    if (cur.type == 1 && cur.install_year >= 2017) {
      return (prev += Number(cur._count.id));
    } else {
      return (prev += 0);
    }
  }, 0);
  const beforeSolarType2 = data?.solarTypeList.reduce((prev, cur) => {
    if (cur.type == 2 && cur.install_year < 2017) {
      return (prev += Number(cur._count.id));
    } else {
      return (prev += 0);
    }
  }, 0);
  const afterSolarType2 = data?.solarTypeList.reduce((prev, cur) => {
    if (cur.type == 2 && cur.install_year >= 2017) {
      return (prev += Number(cur._count.id));
    } else {
      return (prev += 0);
    }
  }, 0);
  const beforeSolarType3 = data?.solarTypeList.reduce((prev, cur) => {
    if (cur.type == 3 && cur.install_year < 2017) {
      return (prev += Number(cur._count.id));
    } else {
      return (prev += 0);
    }
  }, 0);
  const afterSolarType3 = data?.solarTypeList.reduce((prev, cur) => {
    if (cur.type == 3 && cur.install_year >= 2017) {
      return (prev += Number(cur._count.id));
    } else {
      return (prev += 0);
    }
  }, 0);

  return (
    <div className="mt-[27.5vw] sm:mt-[110px]">
      <div className="flex px-[6vw] my-[4vw] sm:gap-[48px] sm:px-[96px] sm:my-[30px]">
        {isMobile ? null : (
          <div className="flex-none w-[20vw] h-auto min-w-[311px] hidden sm:block">
            <h2 className="text-[20px] font-bold text-[#3e3e3e] mb-[12px]">
              전주시 태양광 현황
            </h2>
            <hr />
            <ul>
              <li className="mb-[20px] first:mt-[12px] last:mb-0">
                <div className="flex items-center justify-between gap-[5px] mb-[12px]">
                  <h3 className="text-[18px] font-bold text-[#3e3e3e]">
                    발전소 개수
                  </h3>
                  <span className="text-[#5e5e5e] text-[14px]">
                    단위 : 개소
                  </span>
                </div>
                <table className="w-[100%] border-r-[1px] border-t-[1px] border-[#d8d8d8] text-center text-[15px]">
                  <thead>
                    <tr className="bg-[#fafafa] text-[#5f5f5f]">
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        2005~2016
                      </th>
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        2017~2023
                      </th>
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        증감률
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {beforeCountSum
                          ? beforeCountSum.toLocaleString("ko-kr")
                          : "-"}
                      </td>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {afterCountSum
                          ? afterCountSum?.toLocaleString("ko-kr")
                          : "-"}
                      </td>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {beforeCountSum
                          ? `${(
                              (Number(afterCountSum) / Number(beforeCountSum)) *
                                100 -
                              100
                            ).toFixed(1)}%`
                          : "-"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </li>
              <li className="mb-[20px] first:mt-[12px] last:mb-0">
                <div className="flex items-center justify-between gap-[5px] mb-[12px]">
                  <h3 className="text-[18px] font-bold text-[#3e3e3e]">
                    발전용량
                  </h3>
                  <span className="text-[#5e5e5e] text-[14px]">단위 : ㎾</span>
                </div>
                <table className="w-[100%] border-r-[1px] border-t-[1px] border-[#d8d8d8] text-center text-[15px]">
                  <thead>
                    <tr className="bg-[#fafafa] text-[#5f5f5f]">
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        2005~2016
                      </th>
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        2017~2023
                      </th>
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        증감률
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {beforeVolumeSum
                          ? Math.round(beforeVolumeSum).toLocaleString("ko-kr")
                          : "-"}
                      </td>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {afterVolumeSum
                          ? Math.round(afterVolumeSum).toLocaleString("ko-kr")
                          : "-"}
                      </td>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {beforeVolumeSum
                          ? `${(
                              (Number(afterVolumeSum) /
                                Number(beforeVolumeSum)) *
                                100 -
                              100
                            ).toFixed(1)}%`
                          : "-"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </li>
              <li className="mb-[20px] first:mt-[12px] last:mb-0">
                <div className="flex items-center justify-between gap-[5px] mb-[12px]">
                  <h3 className="text-[18px] font-bold text-[#3e3e3e]">
                    예상 연간 발전량
                  </h3>
                  <span className="text-[#5e5e5e] text-[14px]">단위 : ㎾h</span>
                </div>
                <table className="w-[100%] border-r-[1px] border-t-[1px] border-[#d8d8d8] text-center text-[15px]">
                  <thead>
                    <tr className="bg-[#fafafa] text-[#5f5f5f]">
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        2005~2016
                      </th>
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        2017~2023
                      </th>
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        증감률
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {beforeVolumeSum
                          ? Math.round(
                              beforeVolumeSum * AVERAGE_SUN_HOUR * 365
                            ).toLocaleString("ko-kr")
                          : "-"}
                      </td>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {afterVolumeSum
                          ? Math.round(
                              afterVolumeSum * AVERAGE_SUN_HOUR * 365
                            ).toLocaleString("ko-kr")
                          : "-"}
                      </td>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {beforeVolumeSum
                          ? `${(
                              (Number(afterVolumeSum) /
                                Number(beforeVolumeSum)) *
                                100 -
                              100
                            ).toFixed(1)}%`
                          : "-"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </li>
            </ul>
            <div className="flex justify-between items-center mb-[12px] mt-[50px]">
              <h2 className="text-[20px] font-bold text-[#3e3e3e]">
                전주시 태양광 유형
              </h2>
              <span className="text-[#5e5e5e] text-[14px]">단위 : 개소</span>
            </div>
            <hr />
            <ul>
              <li className="mb-[20px] first:mt-[12px] last:mb-0">
                <div className="flex items-center gap-[5px] mb-[12px]">
                  <div className="w-[12px] h-[12px] rounded-full bg-[#e6233a] border-[1px] border-[#33333350]"></div>
                  <h3 className="text-[18px] font-bold text-[#3e3e3e]">
                    베란다형
                  </h3>
                </div>
                <table className="w-[100%] border-r-[1px] border-t-[1px] border-[#d8d8d8] text-center text-[15px]">
                  <thead>
                    <tr className="bg-[#fafafa] text-[#5f5f5f]">
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        2005~2016
                      </th>
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        2017~2023
                      </th>
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        증감률
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {beforeSolarType1
                          ? beforeSolarType1.toLocaleString("ko-kr")
                          : "-"}
                      </td>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {afterSolarType1
                          ? afterSolarType1.toLocaleString("ko-kr")
                          : "-"}
                      </td>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {beforeSolarType1
                          ? `${
                              (Number(afterSolarType1) / beforeSolarType1) *
                                100 -
                              100
                            }%`
                          : "-"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </li>
              <li className="mb-[20px] first:mt-[12px] last:mb-0">
                <div className="flex items-center gap-[5px] mb-[12px]">
                  <div className="w-[12px] h-[12px] rounded-full bg-[#ffa500] border-[1px] border-[#33333350]"></div>
                  <h3 className="text-[18px] font-bold text-[#3e3e3e]">
                    자가용
                  </h3>
                </div>
                <table className="w-[100%] border-r-[1px] border-t-[1px] border-[#d8d8d8] text-center text-[15px]">
                  <thead>
                    <tr className="bg-[#fafafa] text-[#5f5f5f]">
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        2005~2016
                      </th>
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        2017~2023
                      </th>
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        증감률
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {beforeSolarType2
                          ? beforeSolarType2.toLocaleString("ko-kr")
                          : "-"}
                      </td>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {afterSolarType2
                          ? afterSolarType2.toLocaleString("ko-kr")
                          : "-"}
                      </td>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {beforeSolarType2
                          ? `${(
                              (Number(afterSolarType2) / beforeSolarType2) *
                                100 -
                              100
                            ).toFixed(1)}%`
                          : "-"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </li>
              <li className="mb-[20px] first:mt-[12px] last:mb-0">
                <div className="flex items-center gap-[5px] mb-[12px]">
                  <div className="w-[12px] h-[12px] rounded-full bg-[#2680eb] border-[1px] border-[#33333350]"></div>
                  <h3 className="text-[18px] font-bold text-[#3e3e3e]">
                    사업용
                  </h3>
                </div>
                <table className="w-[100%] border-r-[1px] border-t-[1px] border-[#d8d8d8] text-center text-[15px]">
                  <thead>
                    <tr className="bg-[#fafafa] text-[#5f5f5f]">
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        2005~2016
                      </th>
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        2017~2023
                      </th>
                      <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                        증감률
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {beforeSolarType3
                          ? beforeSolarType3.toLocaleString("ko-kr")
                          : "-"}
                      </td>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {afterSolarType3
                          ? afterSolarType3.toLocaleString("ko-kr")
                          : "-"}
                      </td>
                      <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center text-[#3e3e3e]">
                        {beforeSolarType3
                          ? `${(
                              (Number(afterSolarType3) / beforeSolarType3) *
                                100 -
                              100
                            ).toFixed(1)}%`
                          : "-"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </li>
            </ul>
          </div>
        )}
        <div className="flex-none w-[100%] sm:w-[45vw] h-auto sm:min-w-[622px]">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-[3vw] sm:mb-[12px]">
            <h2 className="text-[4.5vw] sm:text-[20px] font-bold text-[#3e3e3e]">
              전주시 태양광 보급 및 발전용량
            </h2>
            <h5 className="text-[3.5vw] sm:text-[16px] text-[#5e5e5e]">
              2023년 10월 기준, 단위 : ㎿h
            </h5>
          </div>
          <KakaoMap
            data={data}
            pinType="solar"
            init={{
              height: isMobile ? "60vw" : "400px",
              pinWidth: 17,
              level: 7,
              latitude: 35.824078559135316,
              longitude: 127.14814325735101,
            }}
            targetId={gridItemId}
          />
          <div className="flex items-center justify-center w-[100%] h-[20vw] sm:h-[100px] bg-gradient-to-tr from-[#F29F3E] to-[#FE631A] gap-[5vw] sm:gap-[20px] cursor-pointer">
            <Link href="http://eturn.or.kr/energy/index.htm" target="_blank">
              <div className="flex flex-col text-white">
                <span className="text-[3.5vw] sm:text-[16px]">
                  무료 상담, 자부담 대폭 감소
                </span>
                <span className="text-[4vw] sm:text-[22px] font-bold">
                  태양광 컨설팅 신청하기
                </span>
              </div>
            </Link>
            <div
              className="w-[10vw] h-[10vw] sm:w-[50px] sm:h-[50px] bg-cover"
              style={{ backgroundImage: `url('/images/solar.svg')` }}
            ></div>
          </div>
          <form onChange={handleSubmit(onChange)}>
            <fieldset disabled={isLoading ? true : false}>
              <div className="flex justify-between gap-[2.5vw] my-[5vw] sm:gap-[10px] sm:my-[20px]">
                <div className="flex flex-wrap gap-[2.5vw] sm:gap-[10px]">
                  <div className="flex">
                    <div className="px-[3vw] py-[2.5vw] text-[3.25vw] sm:px-[15px] sm:py-[10px] sm:text-[14px] border-[1px] border-[#e5e5e5] mr-[-1px] text-[#5e5e5e] bg-[#fafafa]">
                      구/군
                    </div>
                    <div className="relative">
                      <select
                        {...register("gu")}
                        className="pl-[3.5vw] pr-[8.75vw] py-[2.5vw] text-[3.5vw] sm:pl-[15px] sm:pr-[35px] sm:py-[10px] sm:text-[14px] border-[1px] border-[#e5e5e5] text-[#3e3e3e] outline outline-transparent appearance-none cursor-pointer bg-white"
                      >
                        <option value={0}>전체</option>
                        <option value={"덕진구"}>덕진구</option>
                        <option value={"완산구"}>완산구</option>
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
                      보급유형
                    </div>
                    <div className="relative">
                      <select
                        {...register("type")}
                        className="pl-[3.5vw] pr-[8.75vw] py-[2.5vw] text-[3.5vw] sm:pl-[15px] sm:pr-[35px] sm:py-[10px] sm:text-[14px] border-[1px] border-[#e5e5e5] text-[#3e3e3e] outline outline-transparent appearance-none cursor-pointer bg-white"
                      >
                        <option value={0}>전체</option>
                        <option value={1}>베란다</option>
                        <option value={2}>자가용</option>
                        <option value={3}>사업용</option>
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
                      보급연도
                    </div>
                    <div className="relative">
                      <select
                        {...register("install_year")}
                        className="pl-[3.5vw] pr-[8.75vw] py-[2.5vw] text-[3.5vw] sm:pl-[15px] sm:pr-[35px] sm:py-[10px] sm:text-[14px] border-[1px] border-[#e5e5e5] text-[#3e3e3e] outline outline-transparent appearance-none cursor-pointer bg-white"
                        defaultValue={2022}
                      >
                        <option value={2023}>2023</option>
                        <option value={2022}>2022</option>
                        <option value={2021}>2021</option>
                        <option value={2020}>2020</option>
                        <option value={2019}>2019</option>
                        <option value={2018}>2018</option>
                        <option value={2017}>2017</option>
                        <option value={2016}>2016</option>
                        <option value={2015}>2015</option>
                        <option value={2014}>2014</option>
                        <option value={2013}>2013</option>
                        <option value={2012}>2012</option>
                        <option value={2011}>2011</option>
                        <option value={2010}>2010</option>
                        <option value={2009}>2009</option>
                        <option value={2008}>2008</option>
                        <option value={2007}>2007</option>
                        <option value={2006}>2006</option>
                        <option value={2005}>2005</option>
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
              </div>
            </fieldset>
          </form>

          <div className="grid grid-cols-[60%_20%_20%] sm:grid-cols-[40%_15%_15%_15%_15%] text-center px-[3.75vw] py-[2.5vw] text-[3.25vw] sm:px-[15px] sm:py-[10px] sm:text-[14px] text-[#5e5e5e] bg-[#fafafa] border-[1px] border-[#e5e5e5]">
            <span className="text-left">
              보급지역{" "}
              {data ? `[${data.solarCount.toLocaleString("ko-kr")}개]` : null}
            </span>
            {isMobile ? null : <span>보급유형</span>}
            {isMobile ? null : <span>보급연도</span>}
            <span>{isMobile ? "용량" : "보급용량"}</span>
            <span>{isMobile ? "발전량" : "연예상발전량"}</span>
          </div>
          <div></div>
          <ul
            className="mb-[12vw] max-h-[375vw] sm:mb-[60px] sm:max-h-[1500px] overflow-x-hidden overflow-y-scroll"
            ref={gridBodyRef}
          >
            {data?.solar.map((solar, index) => (
              <li
                key={solar.id}
                ref={(ref) => (gridItemRef.current[index] = ref!)}
                className={`box-border border-b-[1px] border-[#e5e5e5] ${
                  solar.id == gridItemId ? `bg-[#e6233a10]` : null
                } cursor-pointer`}
                onClick={function () {
                  getGridItemId(solar.id);
                  if (solar.id == gridItemId) return;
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
                <div className="grid grid-cols-[60%_20%_20%] sm:grid-cols-[40%_15%_15%_15%_15%] text-center pl-[3.75vw] py-[3.75vw] sm:pl-[15px] sm:py-[15px] text-[#3e3e3e] items-center">
                  <div className="flex flex-col">
                    <span className="text-left text-[3.75vw] sm:text-[16px]">
                      {isMobile ? solar.name.slice(0, 12) : solar.name}
                      {isMobile && solar.name.length > 12 ? "..." : null}
                    </span>
                    <span className="text-left text-[3.25vw] sm:text-[13px] text-[#7e7e7e]">
                      {isMobile ? solar.address.slice(0, 15) : solar.address}
                      {isMobile && solar.address.length > 15 ? "..." : null}
                    </span>
                  </div>
                  {isMobile ? null : (
                    <span className="text-center text-[3.5vw] sm:text-[16px]">
                      {solar.type == 1
                        ? "베란다형"
                        : solar.type == 2
                        ? "자가용"
                        : "사업용"}
                    </span>
                  )}
                  {isMobile ? null : (
                    <span className="text-center text-[3.5vw] sm:text-[16px]">
                      {solar.install_year}
                    </span>
                  )}
                  <span className="text-center text-[3.5vw] sm:text-[16px]">
                    {solar.volume.toFixed(2)}㎾
                  </span>
                  <span className="text-center text-[3.5vw] sm:text-[16px]">
                    {Math.round(
                      (solar.volume * AVERAGE_SUN_HOUR * 365) / 1000
                    ).toLocaleString("ko-kr")}
                    ㎿h
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        {isMobile ? null : <RightView />}
      </div>
    </div>
  );
}
