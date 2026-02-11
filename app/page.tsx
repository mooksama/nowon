"use client";

import {
  BarLineChart__solarSupplied,
  DonutChart__elec,
  DonutChart__gas,
  StackedAreaChart__kpxEnergySource,
  StackedColumnChart__c02__jeonbuk,
  StackedColumnChart__c02__jeonju,
} from "@/components/Chart";
import ChartArticle from "@/components/ChartArticle";
import Rank from "@/components/Rank";
import RightView from "@/components/RightView";
import TreeDashboard from "@/components/TreeDashboard";
import { useIsMobile } from "@/libs/client/useIsMobile";

export default function Home() {
  const isMobile = useIsMobile();

  return (
    <main className="bg-white">
      <section
        className="bg-slate-300 h-[30vw] sm:h-[250px] flex bg-center flex-col justify-center items-center w-[100vw] mt-[20vw] sm:min-w-[1536px] sm:mt-[80px]"
        style={{ backgroundImage: `url('/images/bg-jeonju-hanok.jpg')` }}
      >
        <p className="text-[#ffffff99] text-[4vw] sm:text-[24px] flex-none">
          전주시 에너지의 모든 것
        </p>
        <p className="text-white text-[5.5vw] sm:text-[36px] font-bold flex-none">
          전주시 에너지 정보 플랫폼
        </p>
      </section>
      <div className="flex sm:gap-[48px] sm:px-[96px] sm:my-[30px] sm:min-w-[1536px]">
        {!isMobile && <Rank />}
        <section className="flex-none w-[100vw] sm:w-[45vw] sm:min-w-[622px] h-auto">
          <TreeDashboard page="home" />
          <div className="px-[6vw] sm:px-[0px]">
            <ChartArticle
              title="전주시 용도별 에너지 소비"
              auxInfo="2022년 기준"
              isMultiChart={true}
            >
              <div className="flex flex-col sm:flex-row items-center justify-center mt-[2vw] mb-[12vw] sm:mt-[20px] sm:mb-[50px]">
                <DonutChart__elec isMobile={false} />
                <DonutChart__gas isMobile={false} />
              </div>
            </ChartArticle>
            <ChartArticle
              title="전주시 연간 태양광 보급·발전용량 추이"
              auxInfo="단위 : 개소(좌 Y축), ㎿(우 Y축)"
              isMultiChart={false}
            >
              <BarLineChart__solarSupplied isMobile={false} />
            </ChartArticle>
            <ChartArticle
              title="전주시 온실가스 배출현황"
              auxInfo="단위: MtCO₂(막대 상단), %(막대 내부)"
              isMultiChart={false}
            >
              <StackedColumnChart__c02__jeonju isMobile={false} />
            </ChartArticle>
            <ChartArticle
              title="전력거래소 발전원별 전력수급 현황 [5분]"
              auxInfo="전일 기준, 단위 : ㎿"
              isMultiChart={false}
            >
              <StackedAreaChart__kpxEnergySource isMobile={false} />
            </ChartArticle>
          </div>
        </section>
        {!isMobile && <RightView />}
      </div>
    </main>
  );
}
