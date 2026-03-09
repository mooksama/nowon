"use client";

import { useForm } from "react-hook-form";
import { fetcher, formatNumberWithPoint } from "@/libs/client/utils";
import useSWR from "swr";
import { Latest, LatestFormValue, LatestResponse } from "@/types/index";
import { useState } from "react";
import Link from "@/node_modules/next/link";
import { BarChartInCard } from "@/components/Chart";
import { useIsMobile } from "@/libs/client/useIsMobile";
import { KakaoMap } from "@/components/KakaoMap";

export default function Home() {
  const isMobile = useIsMobile();
  const [type, setType] = useState("desc");
  const { register, handleSubmit } = useForm<LatestFormValue>();
  const onChange = (value: LatestFormValue) => {
    setType(value.type);
  };
  const getTextColor = (index: number) =>
    index <= 2
      ? "text-[#FF9B9B]"
      : index <= 5
      ? "text-[#FFC99A]"
      : "text-white";
  const { data, isLoading } = useSWR<LatestResponse>(
    `/api?type=${type}`,
    fetcher
  );
  return (
    <main className="bg-white">
      <section
        className="bg-slate-300 h-[30vw] sm:h-[250px] flex bg-center flex-col justify-center items-center w-[100vw] mt-[20vw] sm:min-w-[1536px] sm:mt-[80px]"
        style={{
          backgroundImage: `url('/images/nowon-bg.png')`,
          backgroundPositionY: `-310px`,
        }}
      >
        <p className="text-white text-[5.5vw] sm:text-[36px] font-bold flex-none">
          노원구 에너지 모니터링 시스템
        </p>
      </section>

      <div className="flex sm:gap-[48px] my-[4.5vw] sm:px-[96px] sm:my-[30px] sm:min-w-[1536px] justify-center min-h-[100vh]">
        <section className="flex-none w-[100vw] sm:w-[45vw] sm:min-w-[622px] h-auto min-h-full">
          <h2 className="text-[4.5vw] sm:text-[24px] font-bold text-[#3e3e3e] m-auto text-center">
            전기소비 현황
          </h2>
          <h3 className="text-[3.25vw] sm:text-[14px] text-[#3e3e3e] m-auto text-center mb-[3vw] sm:mb-[30px]">
            {isLoading || !data?.date
              ? "　"
              : `${new Date(data.date).toLocaleDateString("ko-KR")} 노원구 ${
                  data?.count
                }개 시설`}
          </h3>
          <KakaoMap
            data={data}
            pinType="latest"
            init={{
              height: "200px",
              pinWidth: 20,
              level: 6,
              latitude: 37.63145,
              longitude: 127.0616,
            }}
          />
          <div className="flex gap-[10px] justify-end sm:mt-[30px] px-[5vw] sm:px-[0] sm:mb-0 mt-[4vw] mb-[4vw]">
            <form onChange={handleSubmit(onChange)}>
              <fieldset disabled={isLoading ? true : false}>
                <div className="flex">
                  <div className="px-[2.5vw] py-[2vw] text-[3vw] sm:px-[15px] sm:py-[10px] border-[1px] border-[#e5e5e5] mr-[-1px] text-[#5e5e5e] sm:text-[14px] bg-[#fafafa]">
                    정렬
                  </div>
                  <div className="relative">
                    <select
                      {...register("type")}
                      className="cursor-pointer pl-[2.5vw] pr-[8.75vw] py-[2vw] text-[3vw] sm:pl-[15px] sm:pr-[35px] sm:py-[10px] border-[1px] border-[#e5e5e5] text-[#3e3e3e] sm:text-[14px] outline outline-transparent appearance-none"
                    >
                      <option value="desc">소비량순</option>
                      <option value="name">이름순</option>
                    </select>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-[3.5vw] h-[3.5vw] top-[3vw] right-[3vw] sm:w-[14px] sm:h-[14px] absolute sm:top-[15px] sm:right-[15px]"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                      />
                    </svg>
                  </div>
                </div>
              </fieldset>
            </form>
          </div>
          <ul className="sm:my-[30px] grid sm:grid-cols-3 grid-cols-2 sm:gap-[15px] gap-[3vw] sm:px-0 px-[5vw]">
            {data?.data.map((item: Latest, index: number) => (
              <li
                key={index}
                className="p-[3vw] sm:p-[15px] bg-[#3D62AD] rounded-lg text-white"
              >
                <Link href={`/place?target=${item.cust_no}`}>
                  <div className="text-right text-[3vw] sm:text-sm">
                    {item.type}
                  </div>
                  <div className="font-bold text-[4vw] sm:text-lg sm:mb-[10px] mb-[2.5vw]">
                    {item.cust_name}
                  </div>
                  <div
                    className={`text-[5vw] sm:text-2xl font-bold ${
                      type === "name" ? "text-white" : getTextColor(index)
                    }`}
                  >
                    <BarChartInCard
                      seriesHourly={item.hourly}
                      isMobile={isMobile}
                    />
                    <div className="sm:mt-[10px] mt-[2.5vw] flex flex-col items-center">
                      <div>
                        <span className="text-[3vw] sm:text-sm">소비량 </span>
                        <span>{formatNumberWithPoint(item.daily_sum)}</span>
                        <span className="text-[3vw] sm:text-sm"> ㎾h</span>
                      </div>
                      <div>
                        <span className="text-[3vw] sm:text-sm">단위면적 </span>
                        <span>
                          {(
                            Number(item.daily_sum) / item.total_floor_area
                          ).toLocaleString("ko-kr")}
                        </span>
                        <span className="text-[3vw] sm:text-sm"> ㎾h/㎡</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
