"use client";

import { useForm } from "react-hook-form";

export default function Home() {
  return (
    <main className="bg-white">
      <section
        className="bg-slate-300 h-[30vw] sm:h-[250px] flex bg-center flex-col justify-center items-center w-[100vw] mt-[20vw] sm:min-w-[1536px] sm:mt-[80px] bg"
        style={{
          backgroundImage: `url('/images/nowon-bg.png')`,
          backgroundPositionY: `-310px`,
        }}
      >
        <p className="text-white text-[5.5vw] sm:text-[36px] font-bold flex-none">
          노원구 에너지 모니터링 시스템
        </p>
      </section>
      <div className="flex sm:gap-[48px] my-[4.5vw] sm:px-[96px] sm:my-[30px] sm:min-w-[1536px] justify-center">
        <section className="flex-none w-[100vw] sm:w-[45vw] sm:min-w-[622px] h-auto">
          <h2 className="text-[4.5vw] sm:text-[24px] font-bold text-[#3e3e3e] m-auto text-center">
            전년도 월 전기소비량 비교
          </h2>
          <h3 className="text-[3.25vw] sm:text-[14px] text-[#3e3e3e] m-auto text-center">
            2026년 2월, 노원구 20개 시설
          </h3>
          <div className="flex gap-[10px] justify-end sm:mt-[30px] px-[5vw] sm:px-[0] sm:mb-0 mt-[4vw] mb-[4vw]">
            <div className="flex">
              <div className="px-[2.5vw] py-[2vw] text-[3vw] sm:px-[15px] sm:py-[10px] border-[1px] border-[#e5e5e5] mr-[-1px] text-[#5e5e5e] sm:text-[14px] bg-[#fafafa]">
                월
              </div>
              <div className="relative">
                <select className="pl-[2.5vw] pr-[8.75vw] py-[2vw] text-[3vw] sm:pl-[15px] sm:pr-[35px] sm:py-[10px] border-[1px] border-[#e5e5e5] text-[#3e3e3e] sm:text-[14px] outline outline-transparent appearance-none">
                  <option>1월</option>
                  <option>2월</option>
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
                <select className="pl-[2.5vw] pr-[8.75vw] py-[2vw] text-[3vw] sm:pl-[15px] sm:pr-[35px] sm:py-[10px] border-[1px] border-[#e5e5e5] text-[#3e3e3e] sm:text-[14px] outline outline-transparent appearance-none">
                  <option>절감량순</option>
                  <option>이름순</option>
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
          <ul className="sm:my-[30px] flex-col border-t-[1px]">
            {[
              1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
              20,
            ].map((item) => (
              <li
                key={item}
                className="sm:px-0 px-[5vw] py-[20px] text-[#3e3e3e] border-b-[1px] flex justify-between items-center"
              >
                <div>
                  <div className="font-bold text-[4vw] sm:text-lg mb-[10px]">
                    수락행복발전소
                  </div>
                  <div className="flex-col">
                    <div className="flex h-[15px] items-center mb-[10px]">
                      <div className="mr-[10px] text-[3.25vw] sm:text-[14px]">
                        작년
                      </div>
                      <div className="bg-slate-200 h-[100%] w-20"></div>
                      <div className="ml-[10px] text-[3.25vw] sm:text-[14px]">
                        {item * 100}k
                      </div>
                    </div>
                    <div className="flex h-[15px] items-center">
                      <div className="mr-[10px] text-[3.25vw] sm:text-[14px]">
                        올해
                      </div>
                      <div className="bg-blue-500 h-[100%] w-10"></div>
                      <div className="ml-[10px] text-[3.25vw] sm:text-[14px]">
                        {item * 100}k
                      </div>
                    </div>
                  </div>
                </div>
                <div className="justify-items-end">
                  <div className="text-[3.25vw] sm:text-[14px]">전년대비</div>
                  <div className="text-[5.5vw] sm:text-[24px] font-bold">
                    -{item}.{item}
                    <span className="text-[3.25vw] sm:text-[14px]"> ㎾h</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
