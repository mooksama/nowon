"use client";

import RightView from "@/components/RightView";
import TreeDashboard from "@/components/TreeDashboard";
import Grid__campaign from "@/components/Grid__campaign";
import { useIsMobile } from "@/libs/client/useIsMobile";
import useSWR from "swr";
import { CampaignResponse } from "@/types";
import { fetcher } from "@/libs/client/utils";

export default function Campaign() {
  const isMobile = useIsMobile();
  const { data } = useSWR<CampaignResponse>(`/campaign/api`, fetcher);
  const commaIncentives = data?.campaign.reduce((prev, cur) => {
    if (cur.category == 2) {
      return (prev += 0);
    } else {
      return (prev += cur.money_into + cur.money_away);
    }
  }, 0);
  const turnOffIncentives = data?.campaign.reduce((prev, cur) => {
    if (cur.category == 1) {
      return (prev += 0);
    } else {
      return (prev += cur.money_into + cur.money_away);
    }
  }, 0);

  return (
    <main className="flex px-[6vw] my-[4vw] sm:gap-[48px] sm:px-[96px] sm:my-[30px] mt-[27.5vw] sm:mt-[110px]">
      {!isMobile && (
        <aside className="flex-none w-[20vw] h-auto min-w-[311px] hidden sm:block">
          <div className="flex justify-between items-center mb-[12px]">
            <h2 className="text-[20px] font-bold text-[#3e3e3e]">
              에너지 캠페인 정보
            </h2>
          </div>
          <hr />
          <ul>
            <li className="mb-[20px] first:mt-[12px] last:mb-0">
              <h3 className="text-[18px] font-bold text-[#3e3e3e] mb-[12px]">
                에너지 쉼표
              </h3>
              <div className="flex items-center mb-[5px] gap-[15px]">
                <span className="text-[15px] text-[#5e5e5e] font-bold">
                  참여방법
                </span>
                <div className="w-[1px] border-r-[1px] border-[#e5e5e5]">
                  　
                </div>
                <span className="text-[15px] text-[#3e3e3e]">
                  1시간 전기소비 절감/수요이동
                </span>
              </div>
              <div className="flex items-center mb-[5px] gap-[15px]">
                <span className="text-[15px] text-[#5e5e5e] font-bold">
                  참여조건
                </span>
                <div className="w-[1px] border-r-[1px] border-[#e5e5e5]">
                  　
                </div>
                <span className="text-[15px] text-[#3e3e3e]">
                  AMI 계량기 설치 세대
                </span>
              </div>
              <div className="flex items-center mb-[5px] gap-[15px]">
                <span className="text-[15px] text-[#5e5e5e] font-bold">
                  발령횟수
                </span>
                <div className="w-[1px] border-r-[1px] border-[#e5e5e5]">
                  　
                </div>
                <span className="text-[15px] text-[#3e3e3e]">주 3회</span>
              </div>
              <div className="flex items-center mb-[5px] gap-[15px]">
                <span className="text-[15px] text-[#5e5e5e] font-bold">
                  인센티브
                </span>
                <div className="w-[1px] border-r-[1px] border-[#e5e5e5]">
                  　
                </div>
                <span className="text-[15px] text-[#3e3e3e]">
                  관리 1㎾h당 600~2,000원
                </span>
              </div>
              <div className="flex items-center mb-[5px] gap-[15px]">
                <span className="text-[15px] text-[#5e5e5e] font-bold">
                  누적적립
                </span>
                <div className="w-[1px] border-r-[1px] border-[#e5e5e5]">
                  　
                </div>
                <span className="text-[15px] text-[#3e3e3e]">
                  {Number(commaIncentives).toLocaleString("ko-kr")}원
                </span>
              </div>
              <div className="flex items-center mb-[5px] gap-[15px]">
                <span className="text-[15px] text-[#5e5e5e] font-bold">
                  이번회차
                </span>
                <div className="w-[1px] border-r-[1px] border-[#e5e5e5]">
                  　
                </div>
                <span className="text-[15px] text-[#3e3e3e]">2023년 7~9월</span>
              </div>
              <div className="flex items-center mb-[20px] gap-[15px]">
                <span className="text-[15px] text-[#5e5e5e] font-bold">
                  다음예정
                </span>
                <div className="w-[1px] border-r-[1px] border-[#e5e5e5]">
                  　
                </div>
                <span className="text-[15px] text-[#3e3e3e]">2024년 7~9월</span>
              </div>
              <hr />
            </li>
            <li className="mb-[20px] first:mt-[12px] last:mb-0">
              <h3 className="text-[18px] font-bold text-[#3e3e3e] mb-[12px]">
                소등행사
              </h3>
              <div className="flex items-center mb-[5px] gap-[15px]">
                <span className="text-[15px] text-[#5e5e5e] font-bold">
                  참여방법
                </span>
                <div className="w-[1px] border-r-[1px] border-[#e5e5e5]">
                  　
                </div>
                <span className="text-[15px] text-[#3e3e3e]">
                  15분 소등 및 전기소비 절감
                </span>
              </div>
              <div className="flex items-center mb-[5px] gap-[15px]">
                <span className="text-[15px] text-[#5e5e5e] font-bold">
                  참여조건
                </span>
                <div className="w-[1px] border-r-[1px] border-[#e5e5e5]">
                  　
                </div>
                <span className="text-[15px] text-[#3e3e3e]">
                  AMI 계량기 설치 단지
                </span>
              </div>
              <div className="flex items-center mb-[5px] gap-[15px]">
                <span className="text-[15px] text-[#5e5e5e] font-bold">
                  발령횟수
                </span>
                <div className="w-[1px] border-r-[1px] border-[#e5e5e5]">
                  　
                </div>
                <span className="text-[15px] text-[#3e3e3e]">연 1회</span>
              </div>
              <div className="flex items-center mb-[5px] gap-[15px]">
                <span className="text-[15px] text-[#5e5e5e] font-bold">
                  인센티브
                </span>
                <div className="w-[1px] border-r-[1px] border-[#e5e5e5]">
                  　
                </div>
                <span className="text-[15px] text-[#3e3e3e]">
                  1위 70만원, 2위 30만원 등
                </span>
              </div>
              <div className="flex items-center mb-[5px] gap-[15px]">
                <span className="text-[15px] text-[#5e5e5e] font-bold">
                  누적적립
                </span>
                <div className="w-[1px] border-r-[1px] border-[#e5e5e5]">
                  　
                </div>
                <span className="text-[15px] text-[#3e3e3e]">
                  {Number(turnOffIncentives).toLocaleString("ko-kr")}원
                </span>
              </div>
              <div className="flex items-center mb-[5px] gap-[15px]">
                <span className="text-[15px] text-[#5e5e5e] font-bold">
                  이번회차
                </span>
                <div className="w-[1px] border-r-[1px] border-[#e5e5e5]">
                  　
                </div>
                <span className="text-[15px] text-[#3e3e3e]">
                  2023년 8월 22일(월)
                </span>
              </div>
              <div className="flex items-center mb-[20px] gap-[15px]">
                <span className="text-[15px] text-[#5e5e5e] font-bold">
                  다음예정
                </span>
                <div className="w-[1px] border-r-[1px] border-[#e5e5e5]">
                  　
                </div>
                <span className="text-[15px] text-[#3e3e3e]">
                  2024년 8월 22일(목)
                </span>
              </div>
              <hr />
            </li>
          </ul>
        </aside>
      )}
      <section className="flex-none w-[100%] sm:w-[45vw] h-auto sm:min-w-[622px]">
        <article>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-[3vw] sm:mb-[12px]">
            <h2 className="text-[4.5vw] sm:text-[20px] font-bold text-[#3e3e3e]">
              전주시 에너지 캠페인 참여 성과
            </h2>
            <h5 className="text-[3.5vw] sm:text-[16px] text-[#5e5e5e]">
              2023년 11월 기준
            </h5>
          </div>
          <TreeDashboard page="campaign" />
          <Grid__campaign />
        </article>
      </section>
      {!isMobile && <RightView />}
    </main>
  );
}
