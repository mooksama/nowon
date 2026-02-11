"use client";

import { useIsMobile } from "@/libs/client/useIsMobile";
import { fetcher } from "@/libs/client/utils";
import { CampaignResponse } from "@/types";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import useSWR from "swr";

export default function Grid__campaign() {
  const isMobile = useIsMobile();
  const router = useRouter();
  const gridBodyRef = useRef<HTMLUListElement>(null);
  const { register, handleSubmit } = useForm();
  const [category, setCategory] = useState(0);
  const [saveType, setSaveType] = useState("away");
  const { data } = useSWR<CampaignResponse>(
    `/campaign/api?category=${category}`,
    fetcher
  );
  const onChange = (value: any) => {
    setCategory(value.category);
    setSaveType(value.save_type);
  };
  const campaignsReverse = data?.campaign.sort((a, b) => {
    return b.id - a.id;
  });

  useEffect(() => {
    router.refresh();
  }, [router, category, saveType]);

  return (
    <div>
      <div className="flex justify-between gap-[10px] my-[20px]">
        <div className="flex gap-[2.5vw] sm:gap-[10px]">
          <div className="flex">
            <div className="px-[3vw] py-[2.5vw] text-[3.25vw] sm:px-[15px] sm:py-[10px] sm:text-[14px] border-[1px] border-[#e5e5e5] mr-[-1px] text-[#5e5e5e] bg-[#fafafa]">
              분류
            </div>
            <div className="relative">
              <form onChange={handleSubmit(onChange)}>
                <select
                  {...register("category")}
                  className="pl-[3.5vw] pr-[8.75vw] py-[2.5vw] text-[3.5vw] sm:pl-[15px] sm:pr-[35px] sm:py-[10px] sm:text-[14px] border-[1px] border-[#e5e5e5] text-[#3e3e3e] outline outline-transparent appearance-none cursor-pointer bg-white"
                >
                  <option value={0}>전체</option>
                  <option value={1}>에너지 쉼표</option>
                  <option value={2}>소등행사</option>
                </select>
              </form>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-[3.5vw] h-[3.5vw] top-[3.75vw] right-[3.75vw] sm:w-[14px] sm:h-[14px] sm:top-[15px] sm:right-[15px] absolute pointer-events-none"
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
              관리유형
            </div>
            <div className="relative">
              <form onChange={handleSubmit(onChange)}>
                <select
                  {...register("save_type")}
                  className="pl-[3.5vw] pr-[8.75vw] py-[2.5vw] text-[3.5vw] sm:pl-[15px] sm:pr-[35px] sm:py-[10px] sm:text-[14px] border-[1px] border-[#e5e5e5] text-[#3e3e3e] outline outline-transparent appearance-none cursor-pointer bg-white"
                >
                  <option value="away">절감</option>
                  <option value="into">집중</option>
                </select>
              </form>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-[3.5vw] h-[3.5vw] top-[3.75vw] right-[3.75vw] sm:w-[14px] sm:h-[14px] sm:top-[15px] sm:right-[15px] absolute pointer-events-none"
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
      <div className="grid grid-cols-4 sm:grid-cols-5 text-center px-[3.75vw] py-[2.5vw] text-[3.25vw] sm:px-[15px] sm:py-[10px] sm:text-[14px] text-[#5e5e5e] bg-[#fafafa] border-[1px] border-[#e5e5e5]">
        <span>날짜</span>
        {!isMobile && <span>분류</span>}
        <span>참여세대</span>
        <span>{saveType == "away" ? "절감량" : "집중량"}</span>
        <span>적립금</span>
      </div>
      <ul
        ref={gridBodyRef}
        className="mb-[12vw] max-h-[375vw] sm:mb-[60px] sm:max-h-[1500px] overflow-x-hidden overflow-y-scroll"
      >
        {campaignsReverse?.map((campaign) => (
          <li key={campaign.id} className="border-b-[1px] border-[#e5e5e5]">
            <div className="grid grid-cols-4 sm:grid-cols-5 text-center pl-[3.75vw] py-[3.75vw] sm:pl-[15px] sm:py-[15px] text-[#3e3e3e]">
              <span className="text-[3.75vw] sm:text-[16px]">
                {isMobile
                  ? campaign.date.toString().slice(2, 10)
                  : campaign.date.toString().slice(0, 10)}
              </span>
              {!isMobile && (
                <span>
                  {campaign.category == 1 ? "에너지 쉼표" : "소등행사"}
                </span>
              )}
              <span className="text-[3.75vw] sm:text-[16px]">
                {campaign.household.toLocaleString("ko-kr")}세대
              </span>
              <span className="text-[3.75vw] sm:text-[16px]">
                {saveType == "away"
                  ? campaign.save_away.toLocaleString("ko-kr")
                  : campaign.save_into.toLocaleString("ko-kr")}
                ㎾h
              </span>
              <span className="text-[3.75vw] sm:text-[16px]">
                {saveType == "away"
                  ? campaign.money_away.toLocaleString("ko-kr")
                  : campaign.money_into.toLocaleString("ko-kr")}
                원
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
