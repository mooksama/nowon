"use client";

import Image from "next/image";
import TreeByJeonju from "public/images/tree-by-jeonju.svg";
import useSWR from "swr";
import Link from "next/link";
import { CampaignResponse, TreeDashboardProps } from "@/types";
import {
  calculateNumberOfTrees,
  calculateTreeAbsorption,
  fetcher,
} from "@/libs/client/utils";

export default function TreeDashboard({ page }: TreeDashboardProps) {
  const { data } = useSWR<CampaignResponse>(`/campaign/api`, fetcher);
  const allSaveComps = data?.campaign.reduce((prev, cur) => {
    return (prev += cur.save_into + cur.save_away);
  }, 0);
  const allSaveInto = data?.campaign.reduce((prev, cur) => {
    return (prev += cur.save_into);
  }, 0);
  const allSaveAway = data?.campaign.reduce((prev, cur) => {
    return (prev += cur.save_away);
  }, 0);
  return page == "home" ? (
    <article>
      <Link href="./campaign">
        <div className="border-[1px] border-[#e5e5e5] px-[6vw] py-[6vw] mb-[8vw] shadow-md text-center hover:bg-[#fafafa] active:bg-[#f6f6f6] sm:px-[30px] sm:py-[20px] sm:mb-[50px]">
          <p className="text-right text-[#5e5e5e] text-[3.5vw] sm:text-[16px]">
            2023년 11월 기준
          </p>
          <Image
            className="w-[40vw] m-auto mb-[2vw] sm:w-[180px] sm:mb-[10px]"
            src={TreeByJeonju}
            alt="전주시민의 나무"
          />
          <span className="text-[#D30045] text-[4vw] sm:text-[18px]">
            전주시민이 에너지 관리로 심은 나무
          </span>
          <br />
          <span className="text-[#e42239] text-[5.5vw] sm:text-[24px] font-bold">
            현재{" "}
            {allSaveComps == undefined
              ? 0
              : calculateNumberOfTrees(allSaveComps)}
            그루째
          </span>
        </div>
      </Link>
    </article>
  ) : (
    <article>
      <div className="border-[1px] border-[#e5e5e5] px-[5vw] py-[5vw] mb-[5vw] sm:px-[30px] sm:py-[20px] sm:mb-[20px] shadow-md">
        <div className="text-[#D30045] text-[3.5vw] mb-[1vw] sm:text-[16px] sm:mb-[5px] text-left">
          전주 시민이 에너지 관리로 심은 나무
        </div>
        <div className="text-[#e6233a] text-[5vw] sm:text-[22px] text-left font-bold">
          현재{" "}
          {allSaveComps == undefined ? 0 : calculateNumberOfTrees(allSaveComps)}
          그루째
        </div>
        <Image
          className="w-[35vw] sm:w-[180px] m-auto mt-[0] mb-[3vw] sm:mt-[-45px] sm:mb-[-45px] text-center"
          src={TreeByJeonju}
          alt="전주시민의 나무"
        />
        <div className="text-[#5e5e5e] text-[3.75vw] mb-[0] sm:text-[16px] sm:mb-[5px] text-right">
          <span className="mr-[2.5vw] sm:mr-[10px]">탄소흡수량</span>
          <span className="text-[#e6233a] font-bold">
            {calculateTreeAbsorption(Number(allSaveComps))}tCO₂
          </span>
        </div>
        <div className="text-[#5e5e5e] text-[3.75vw] mb-[0] sm:text-[16px] sm:mb-[5px] text-right">
          <span className="mr-[2.5vw] sm:mr-[10px]">전기집중량</span>
          <span className="text-[#e6233a] font-bold">
            {Number(allSaveInto).toFixed(2)}㎾h
          </span>
        </div>
        <div className="text-[#5e5e5e] text-[3.75vw] mb-[0] sm:text-[16px] sm:mb-[5px] text-right">
          <span className="mr-[2.5vw] sm:mr-[10px]">전기절감량</span>
          <span className="text-[#e6233a] font-bold">
            {Number(allSaveAway).toFixed(2)}㎾h
          </span>
        </div>
      </div>
    </article>
  );
}
