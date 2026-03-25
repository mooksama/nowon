"use client";

import { useForm } from "react-hook-form";
import { fetcher, formatNumberWithPoint } from "@/libs/client/utils";
import useSWR from "swr";
import { Latest, LatestResponse, PlaceType } from "@/types/index";
import { useState } from "react";
import Link from "@/node_modules/next/link";
import { BarChartInCard } from "@/components/Chart";
import { useIsMobile } from "@/libs/client/useIsMobile";
import { KakaoMap } from "@/components/KakaoMap";

export default function Home() {
  const isMobile = useIsMobile();
  const [type, setType] = useState("0");
  const [order, setOrder] = useState("desc");
  const { register, handleSubmit } = useForm();
  const onChange = (value: any) => {
    setType(value.type);
    setOrder(value.order);
  };
  const getTextColor = (index: number) =>
    index <= 2
      ? "text-[#FF9B9B]"
      : index <= 5
      ? "text-[#FFC99A]"
      : "text-white";
  const { data, isLoading } = useSWR<LatestResponse>(
    `/api?type=${type}&order=${order}`,
    fetcher
  );

  const icons = {
    체육: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={isMobile ? "3vw" : "16"}
        height={isMobile ? "3vw" : "16"}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-volleyball-icon lucide-volleyball"
      >
        <path d="M11.1 7.1a16.55 16.55 0 0 1 10.9 4" />
        <path d="M12 12a12.6 12.6 0 0 1-8.7 5" />
        <path d="M16.8 13.6a16.55 16.55 0 0 1-9 7.5" />
        <path d="M20.7 17a12.8 12.8 0 0 0-8.7-5 13.3 13.3 0 0 1 0-10" />
        <path d="M6.3 3.8a16.55 16.55 0 0 0 1.9 11.5" />
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),

    문화집회: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={isMobile ? "3vw" : "16"}
        height={isMobile ? "3vw" : "16"}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-circle-pile-icon lucide-circle-pile"
      >
        <circle cx="12" cy="19" r="2" />
        <circle cx="12" cy="5" r="2" />
        <circle cx="16" cy="12" r="2" />
        <circle cx="20" cy="19" r="2" />
        <circle cx="4" cy="19" r="2" />
        <circle cx="8" cy="12" r="2" />
      </svg>
    ),

    주민센터: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={isMobile ? "3vw" : "16"}
        height={isMobile ? "3vw" : "16"}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-landmark-icon lucide-landmark"
      >
        <path d="M10 18v-7" />
        <path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z" />
        <path d="M14 18v-7" />
        <path d="M18 18v-7" />
        <path d="M3 22h18" />
        <path d="M6 18v-7" />
      </svg>
    ),

    보건소: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={isMobile ? "3vw" : "16"}
        height={isMobile ? "3vw" : "16"}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-cross-icon lucide-cross"
      >
        <path d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z" />
      </svg>
    ),

    커뮤니티: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={isMobile ? "3vw" : "16"}
        height={isMobile ? "3vw" : "16"}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-users-round-icon lucide-users-round"
      >
        <path d="M18 21a8 8 0 0 0-16 0" />
        <circle cx="10" cy="8" r="5" />
        <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
      </svg>
    ),

    노유자: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={isMobile ? "3vw" : "16"}
        height={isMobile ? "3vw" : "16"}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-baby-icon lucide-baby"
      >
        <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
        <path d="M15 12h.01" />
        <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
        <path d="M9 12h.01" />
      </svg>
    ),

    카페: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={isMobile ? "3vw" : "16"}
        height={isMobile ? "3vw" : "16"}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-coffee-icon lucide-coffee"
      >
        <path d="M10 2v2" />
        <path d="M14 2v2" />
        <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
        <path d="M6 2v2" />
      </svg>
    ),
  };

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
              height: isMobile ? "200px" : "300px",
              pinWidth: 20,
              level: 6,
              latitude: 37.63145,
              longitude: 127.0616,
            }}
          />
          <div className="flex gap-[10px] justify-end sm:mt-[30px] px-[5vw] sm:px-[0] sm:mb-0 mt-[4vw] mb-[4vw]">
            <form onChange={handleSubmit(onChange)}>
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
                        <option value={"0"}>전체</option>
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
                    <div className="px-[2.5vw] py-[2vw] text-[3vw] sm:px-[15px] sm:py-[10px] border-[1px] border-[#e5e5e5] mr-[-1px] text-[#5e5e5e] sm:text-[14px] bg-[#fafafa]">
                      정렬
                    </div>
                    <div className="relative">
                      <select
                        {...register("order")}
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
                  <div className="text-right text-[3vw] sm:text-sm flex items-center justify-end sm:gap-[5px] gap-[0.75vw]">
                    {item.type}
                    {icons[item.type as PlaceType]}
                  </div>
                  <div className="font-bold text-[4vw] sm:text-lg sm:mb-[10px] mb-[2.5vw]">
                    {item.cust_name}
                  </div>
                  <div
                    className={`text-[5vw] sm:text-2xl font-bold ${
                      order === "name" ? "text-white" : getTextColor(index)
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
