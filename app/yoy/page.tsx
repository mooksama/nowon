"use client";

import { fetcher, formatNumber } from "@/libs/client/utils";
import useSWR from "swr";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Yoy, YoyFormValue, YoyResponse } from "@/types/index";
import Link from "@/node_modules/next/link";

export default function Yoy() {
  const [month, setMonth] = useState(1);
  const [type, setType] = useState("desc");
  const { register, handleSubmit } = useForm<YoyFormValue>();
  const onChange = (value: YoyFormValue) => {
    setMonth(value.month);
    setType(value.type);
  };

  const { data, isLoading } = useSWR<YoyResponse>(
    `yoy/api?month=${month}&type=${type}`,
    fetcher
  );

  const maxValue = data?.data.length
    ? Math.max(
        ...data?.data.map((d: Yoy) =>
          Math.max(Number(d.lastYear) || 0, Number(d.thisYear) || 0)
        )
      )
    : 0;

  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (!data) return;

    setAnimated(false);

    const id = requestAnimationFrame(() => {
      setAnimated(true);
    });

    return () => cancelAnimationFrame(id);
  }, [data]);

  return (
    <main className="bg-white">
      <section
        className="bg-slate-300 h-[30vw] sm:h-[250px] flex bg-center flex-col justify-center items-center w-[100vw] mt-[20vw] sm:min-w-[1536px] sm:mt-[80px] bg"
        style={{
          backgroundImage: `url('/images/nowon-bg.png')`,
          backgroundPositionY: `-310px`,
        }}
      >
        <p className="text-white text-[5vw] sm:text-[36px] font-bold flex-none">
          노원구 에너지 모니터링 시스템
        </p>
      </section>
      <div className="flex sm:gap-[48px] my-[4.5vw] sm:px-[96px] sm:my-[30px] sm:min-w-[1536px] justify-center min-h-[100vh]">
        <section className="flex-none w-[100vw] sm:w-[45vw] sm:min-w-[622px] h-auto">
          <h2 className="text-[4.5vw] sm:text-[24px] font-bold text-[#3e3e3e] m-auto text-center">
            전년도 월 전기소비량 비교
          </h2>
          <h3 className="text-[3.25vw] sm:text-[14px] text-[#3e3e3e] m-auto text-center">
            {isLoading ? "　" : `${data?.date}, 노원구 ${data?.count}개 시설`}
          </h3>
          <div className="flex gap-[10px] justify-end sm:mt-[30px] px-[5vw] sm:px-[0] sm:mb-0 mt-[4vw] mb-[4vw]">
            <form onChange={handleSubmit(onChange)}>
              <fieldset
                className="flex gap-[2.5vw] sm:gap-[10px]"
                disabled={isLoading ? true : false}
              >
                <div className="flex">
                  <div className="px-[2.5vw] py-[2vw] text-[3vw] sm:px-[15px] sm:py-[10px] border-[1px] border-[#e5e5e5] mr-[-1px] text-[#5e5e5e] sm:text-[14px] bg-[#fafafa]">
                    월
                  </div>
                  <div className="relative">
                    <select
                      {...register("month")}
                      className="cursor-pointer pl-[2.5vw] pr-[8.75vw] py-[2vw] text-[3vw] sm:pl-[15px] sm:pr-[35px] sm:py-[10px] border-[1px] border-[#e5e5e5] text-[#3e3e3e] sm:text-[14px] outline outline-transparent appearance-none"
                    >
                      <option value={1}>1월</option>
                      <option value={2}>2월</option>
                      <option value={3}>3월</option>
                      <option value={4}>4월</option>
                      <option value={5}>5월</option>
                      <option value={6}>6월</option>
                      <option value={7}>7월</option>
                      <option value={8}>8월</option>
                      <option value={9}>9월</option>
                      <option value={10}>10월</option>
                      <option value={11}>11월</option>
                      <option value={12}>12월</option>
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
                <div className="flex">
                  <div className="px-[2.5vw] py-[2vw] text-[3vw] sm:px-[15px] sm:py-[10px] border-[1px] border-[#e5e5e5] mr-[-1px] text-[#5e5e5e] sm:text-[14px] bg-[#fafafa]">
                    정렬
                  </div>
                  <div className="relative">
                    <select
                      {...register("type")}
                      className="cursor-pointer pl-[2.5vw] pr-[8.75vw] py-[2vw] text-[3vw] sm:pl-[15px] sm:pr-[35px] sm:py-[10px] border-[1px] border-[#e5e5e5] text-[#3e3e3e] sm:text-[14px] outline outline-transparent appearance-none"
                    >
                      <option value="desc">증감량순</option>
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
          <ul className="sm:my-[30px] flex-col border-t-[1px]">
            {data?.data.map((item: Yoy, index: number) => {
              const lastWidth = (Number(item.lastYear) / maxValue) * 100;
              const thisWidth = (Number(item.thisYear) / maxValue) * 100;

              return (
                <li
                  key={index}
                  className="sm:px-0 px-[5vw] py-[20px] text-[#3e3e3e] border-b-[1px]"
                >
                  <Link
                    href={`/place?target=${item.cust_no}`}
                    className="w-full flex justify-between items-center"
                  >
                    <div className="w-[60%]">
                      <div className="font-bold text-[4vw] sm:text-lg mb-[10px]">
                        {item.cust_name}
                      </div>
                      <div className="flex-col">
                        <div className="flex h-[15px] items-center mb-[10px]">
                          <div className="mr-[10px] text-[3vw] sm:text-[14px] min-w-fit shrink-0">
                            작년
                          </div>
                          <div className="flex-1 h-full">
                            <div
                              className="bg-slate-200 h-[100%] transition-all duration-1000 ease-in-out"
                              style={{
                                width: animated ? `${lastWidth}%` : "0%",
                              }}
                            ></div>
                          </div>
                          <div className="ml-[10px] text-[3vw] sm:text-[14px] shrink-0">
                            {formatNumber(item.lastYear)}k
                          </div>
                        </div>
                        <div className="flex h-[15px] items-center">
                          <div className="mr-[10px] text-[3vw] sm:text-[14px] min-w-fit shrink-0">
                            올해
                          </div>
                          <div className="flex-1 h-full">
                            <div
                              className="bg-blue-500 h-[100%] transition-all duration-1000 ease-in-out"
                              style={{
                                width: animated ? `${thisWidth}%` : "0%",
                              }}
                            ></div>
                          </div>
                          <div className="ml-[10px] text-[3vw] sm:text-[14px] shrink-0">
                            {formatNumber(item.thisYear)}k
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="justify-items-end">
                      <div className="text-[3.25vw] sm:text-[14px]">
                        전년대비
                      </div>
                      <div className="text-[5vw] sm:text-[24px] font-bold">
                        {Number(item.diff) > 0
                          ? `+${formatNumber(item.diff)}`
                          : formatNumber(item.diff)}
                        <span className="text-[3vw] sm:text-[14px]"> ㎾h</span>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}
