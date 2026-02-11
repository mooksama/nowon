"use client";

import { KakaoMap } from "@/components/KakaoMap";
import RightView from "@/components/RightView";
import SideStatus from "@/components/SideStatus";
import { useIsMobile } from "@/libs/client/useIsMobile";
import {
  adjustDigitElec,
  adjustDigitGas,
  fetcher,
  percent,
} from "@/libs/client/utils";
import { TargetRegionResponse, TotalRegionResponse } from "@/types";
import { useRef, useState } from "react";
import useSWR from "swr";

export default function Region() {
  const isMobile = useIsMobile();
  const [gu, setGu] = useState(1);
  const [elecMode, setElecMode] = useState(true);
  const [gasMode, setGasMode] = useState(false);
  const onElecModeClick = () => {
    setElecMode(true);
    setGasMode(false);
  };
  const onGasModeClick = () => {
    setGasMode(true);
    setElecMode(false);
  };
  const [gridItemId, setGridItemId] = useState<number>(1);
  const getGridItemId = (value: number) => {
    setGridItemId(value);
  };
  const { data: targetModeData } = useSWR<TargetRegionResponse>(
    elecMode
      ? `/region/elec/api?gu=${gu}&target=${gridItemId}`
      : `/region/gas/api?gu=${gu}&target=${gridItemId}`,
    fetcher
  );

  const gridBodyRef = useRef<HTMLUListElement>(null);
  const gridItemRef = useRef<HTMLLIElement[]>([]);

  return (
    <main className="flex px-[6vw] my-[4vw] sm:gap-[48px] sm:px-[96px] sm:my-[30px] mt-[27.5vw] sm:mt-[110px]">
      {!isMobile && (
        <aside className="flex-none w-[20vw] h-auto min-w-[311px] hidden sm:block">
          <div className="flex justify-between items-center mb-[12px]">
            <h2 className="text-[20px] font-bold text-[#3e3e3e]">
              전주시 용도별 전기소비
            </h2>
            <span className="text-[#5e5e5e] text-[14px]">단위 : GWh</span>
          </div>
          <hr />
          <SideStatus type="elec" />
          <div className="flex justify-between items-center mb-[12px] mt-[50px]">
            <h2 className="text-[20px] font-bold text-[#3e3e3e]">
              전주시 용도별 가스소비
            </h2>
            <span className="text-[#5e5e5e] text-[14px]">단위 : km²</span>
          </div>
          <hr />
          <SideStatus type="gas" />
        </aside>
      )}
      <section className="flex-none w-[100%] sm:w-[45vw] h-auto sm:min-w-[622px]">
        <article>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-[3vw] sm:mb-[12px]">
            <h2 className="text-[4.5vw] sm:text-[20px] font-bold text-[#3e3e3e]">
              전주시 지역별 에너지소비
            </h2>
            <h5 className="text-[3.5vw] sm:text-[16px] text-[#5e5e5e]">
              2022년 기준
            </h5>
          </div>
          <div className="flex mt-[3vw] sm:mt-[12px]">
            <div
              onClick={onElecModeClick}
              className={`border-x-[1px] border-[#e5e5e5] bg-white cursor-pointer mb-[-1px] ${
                !elecMode && "border-b-[1px]"
              }`}
            >
              <div
                className={`w-[100%] h-[3px] mb-[3vw] sm:mb-[15px] ${
                  elecMode ? "bg-[#e6233a]" : "bg-[#e5e5e5]"
                }`}
              ></div>
              <p
                className={`pb-[3vw] px-[8vw] text-[4vw] sm:pb-[15px] sm:px-[35px] sm:text-[18px] ${
                  elecMode
                    ? "text-[#e6233a] font-bold"
                    : "text-[#5e5e5e] font-normal"
                }`}
              >
                전기
              </p>
            </div>
            <div
              onClick={onGasModeClick}
              className={`border-x-[1px] border-[#e5e5e5] bg-white cursor-pointer mb-[-1px] ml-[-1px] ${
                !gasMode && "border-b-[1px]"
              }`}
            >
              <div
                className={`w-[100%] h-[3px] mb-[3vw] sm:mb-[15px] ${
                  gasMode ? "bg-[#e6233a]" : "bg-[#e5e5e5]"
                }`}
              ></div>
              <p
                className={`pb-[3vw] px-[8vw] text-[4vw] sm:pb-[15px] sm:px-[35px] sm:text-[18px] ${
                  gasMode
                    ? "text-[#e6233a] font-bold"
                    : "text-[#5e5e5e] font-normal"
                }`}
              >
                가스
              </p>
            </div>
          </div>
          <div className="p-0 sm:p-[30px] border-0 sm:border-[1px] border-[#e5e5e5]">
            <KakaoMap
              data={targetModeData}
              pinType="region"
              init={{
                height: "350px",
                pinWidth: 250,
                level: 7,
                latitude: 35.8008943,
                longitude: 127.104555,
              }}
            />
            <div className="grid grid-cols-6 text-center px-[3vw] py-[2vw] text-[3.25vw] sm:px-[15px] sm:py-[10px] sm:text-[14px] text-[#5e5e5e] bg-[#fafafa] border-[1px] border-[#e5e5e5]">
              <span>지역명</span>
              <span>주택용</span>
              <span>산업용</span>
              <span>일반용</span>
              <span>기타</span>
              <span>합계</span>
            </div>
            <ul className="mb-[12vw] min-h-[40vw] sm:mb-[60px] sm:min-h-[165px]">
              {targetModeData?.regionMainWithConsumption.map((item, index) => (
                <li
                  key={item.id}
                  className={`${
                    item.id == gridItemId
                      ? `bg-[#e6233a10] text-[#e6233a]`
                      : `text-[#3e3e3e]`
                  } border-b-[1px] border-[#e5e5e5] cursor-pointer`}
                  onClick={() => {
                    setGu(index + 1);
                    getGridItemId(item.id);
                  }}
                >
                  <div className="grid grid-cols-6 text-center px-[3vw] py-[3vw] text-[3.5vw] sm:px-[15px] sm:py-[15px] sm:text-[16px]">
                    <span>{item.name}</span>
                    <span>
                      {elecMode
                        ? adjustDigitElec(item.type_residential)
                        : adjustDigitGas(item.type_residential)}
                    </span>
                    <span>
                      {elecMode
                        ? adjustDigitElec(item.type_industrial)
                        : adjustDigitGas(item.type_industrial)}
                    </span>
                    <span>
                      {elecMode
                        ? adjustDigitElec(item.type_general)
                        : adjustDigitGas(item.type_general)}
                    </span>
                    <span>
                      {elecMode
                        ? adjustDigitElec(item.type_other)
                        : adjustDigitGas(item.type_other)}
                    </span>
                    <span>
                      {elecMode
                        ? adjustDigitElec(item.type_all)
                        : adjustDigitGas(item.type_all)}
                    </span>
                  </div>
                  {item.id == gridItemId ? (
                    <div className="p-[3vw] sm:p-[15px] border-[1px] border-[#e5e5e5] mb-[-1px]">
                      <div className="flex items-center text-[#5e5e5e] text-[3.25vw] mb-[2vw] gap-[3vw] sm:text-[14px] sm:mb-[10px] sm:gap-[15px]">
                        <h4>종별분포</h4>
                        <div className="flex items-center">
                          <div className="w-[2vw] h-[2vw] mr-[1.25vw] sm:w-[10px] sm:h-[10px] sm:mr-[5px] rounded-full bg-[#009dff]"></div>
                          <div>주택용</div>
                        </div>
                        <div className="flex items-center">
                          <div className="w-[2vw] h-[2vw] mr-[1.25vw] sm:w-[10px] sm:h-[10px] sm:mr-[5px] rounded-full bg-[#E52439]"></div>
                          <div>산업용</div>
                        </div>
                        <div className="flex items-center">
                          <div className="w-[2vw] h-[2vw] mr-[1.25vw] sm:w-[10px] sm:h-[10px] sm:mr-[5px] rounded-full bg-[#71C392]"></div>
                          <div>일반용</div>
                        </div>
                        <div className="flex items-center">
                          <div className="w-[2vw] h-[2vw] mr-[1.25vw] sm:w-[10px] sm:h-[10px] sm:mr-[5px] rounded-full bg-[#FCC046]"></div>
                          <div>기타</div>
                        </div>
                      </div>
                      <div className="flex w-[100%]">
                        <div
                          className="bg-[#009DFF] text-white font-bold text-center text-[3.5vw] sm:text-[16px]"
                          style={{
                            width: `${
                              (item.type_residential / item.type_all) * 100
                            }%`,
                          }}
                        >
                          {percent(item.type_residential, item.type_all)}
                        </div>
                        <div
                          className="bg-[#E52439] text-white font-bold text-center text-[3.5vw] sm:text-[16px]"
                          style={{
                            width: `${
                              (item.type_industrial / item.type_all) * 100
                            }%`,
                          }}
                        >
                          {percent(item.type_industrial, item.type_all)}
                        </div>
                        <div
                          className="bg-[#71C392] text-white font-bold text-center text-[3.5vw] sm:text-[16px]"
                          style={{
                            width: `${
                              (item.type_general / item.type_all) * 100
                            }%`,
                          }}
                        >
                          {percent(item.type_general, item.type_all)}
                        </div>
                        <div
                          className="bg-[#FCC046] text-white font-bold text-center text-[3.5vw] sm:text-[16px]"
                          style={{
                            width: `${
                              (item.type_other / item.type_all) * 100
                            }%`,
                          }}
                        >
                          {percent(item.type_other, item.type_all)}
                        </div>
                      </div>
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
            <div className="flex justify-between items-center mb-[3vw] mt-[12vw] sm:mb-[12px] sm:mt-[50px]">
              <h2 className="text-[4.5vw] sm:text-[20px] font-bold text-[#3e3e3e]">
                {gu == 1 ? "전주시" : gu == 2 ? "덕진구" : "완산구"} 동별
                전기소비 분포
              </h2>
            </div>
            <div className="grid grid-cols-[25%_15%_15%_15%_15%_15%] sm:grid-cols-6 text-center px-[3vw] py-[2vw] text-[3.25vw] sm:px-[15px] sm:py-[10px] sm:text-[14px] text-[#5e5e5e] bg-[#fafafa] border-[1px] border-[#e5e5e5]">
              <span>지역명</span>
              <span>주택용</span>
              <span>산업용</span>
              <span>일반용</span>
              <span>기타</span>
              <span>합계</span>
            </div>
            <ul
              ref={gridBodyRef}
              className="mb-[12vw] max-h-[300vw] sm:mb-[60px] sm:max-h-[1200px] overflow-x-hidden overflow-y-scroll"
            >
              {targetModeData?.regionSubWithConsumption.map((item, index) => (
                <li
                  key={item.id}
                  ref={(ref) => (gridItemRef.current[index] = ref!)}
                  className={`${
                    item.id == gridItemId
                      ? `bg-[#e6233a10] text-[#e6233a]`
                      : `text-[#3e3e3e]`
                  } box-border border-b-[1px] border-[#e5e5e5] cursor-pointer mr-0 sm:mr-[-16px]`}
                  onClick={() => {
                    getGridItemId(item.id);
                    if (item.id == gridItemId) return;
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
                  <div className="grid grid-cols-[25%_15%_15%_15%_15%_15%] sm:grid-cols-6 text-center px-[3vw] py-[3vw] text-[3.5vw] sm:px-[15px] sm:py-[15px] sm:text-[16px] items-center">
                    <span>{item.name}</span>
                    <span>
                      {elecMode
                        ? adjustDigitElec(item.type_residential)
                        : adjustDigitGas(item.type_residential)}
                    </span>{" "}
                    <span>
                      {elecMode
                        ? adjustDigitElec(item.type_industrial)
                        : adjustDigitGas(item.type_industrial)}
                    </span>{" "}
                    <span>
                      {elecMode
                        ? adjustDigitElec(item.type_general)
                        : adjustDigitGas(item.type_general)}
                    </span>{" "}
                    <span>
                      {elecMode
                        ? adjustDigitElec(item.type_other)
                        : adjustDigitGas(item.type_other)}
                    </span>{" "}
                    <span>
                      {elecMode
                        ? adjustDigitElec(item.type_all)
                        : adjustDigitGas(item.type_all)}
                    </span>
                  </div>
                  {item.id == gridItemId ? (
                    <div className="p-[3vw] sm:p-[15px] border-[1px] border-[#e5e5e5] mb-[-1px]">
                      <div className="flex items-center text-[#5e5e5e] text-[3.25vw] mb-[2vw] gap-[3vw] sm:text-[14px] sm:mb-[10px] sm:gap-[15px]">
                        <h4>종별분포</h4>
                        <div className="flex items-center">
                          <div className="w-[2vw] h-[2vw] mr-[1.25vw] sm:w-[10px] sm:h-[10px] sm:mr-[5px] rounded-full bg-[#009dff]"></div>
                          <div>주택용</div>
                        </div>
                        <div className="flex items-center">
                          <div className="w-[2vw] h-[2vw] mr-[1.25vw] sm:w-[10px] sm:h-[10px] sm:mr-[5px] rounded-full bg-[#E52439]"></div>
                          <div>산업용</div>
                        </div>
                        <div className="flex items-center">
                          <div className="w-[2vw] h-[2vw] mr-[1.25vw] sm:w-[10px] sm:h-[10px] sm:mr-[5px] rounded-full bg-[#71C392]"></div>
                          <div>일반용</div>
                        </div>
                        <div className="flex items-center">
                          <div className="w-[2vw] h-[2vw] mr-[1.25vw] sm:w-[10px] sm:h-[10px] sm:mr-[5px] rounded-full bg-[#FCC046]"></div>
                          <div>기타</div>
                        </div>
                      </div>
                      <div className="flex w-[100%]">
                        <div
                          className="bg-[#009DFF] text-white font-bold text-center text-[3.5vw] sm:text-[16px]"
                          style={{
                            width: `${
                              item.type_all == 0
                                ? 25
                                : (item.type_residential / item.type_all) * 100
                            }%`,
                          }}
                        >
                          {percent(item.type_residential, item.type_all)}
                        </div>
                        <div
                          className="bg-[#E52439] text-white font-bold text-center text-[3.5vw] sm:text-[16px]"
                          style={{
                            width: `${
                              item.type_all == 0
                                ? 25
                                : (item.type_industrial / item.type_all) * 100
                            }%`,
                          }}
                        >
                          {percent(item.type_industrial, item.type_all)}
                        </div>
                        <div
                          className="bg-[#71C392] text-white font-bold text-center text-[3.5vw] sm:text-[16px]"
                          style={{
                            width: `${
                              item.type_all == 0
                                ? 25
                                : (item.type_general / item.type_all) * 100
                            }%`,
                          }}
                        >
                          {percent(item.type_general, item.type_all)}
                        </div>
                        <div
                          className="bg-[#FCC046] text-white font-bold text-center text-[3.5vw] sm:text-[16px]"
                          style={{
                            width: `${
                              item.type_all == 0
                                ? 25
                                : (item.type_other / item.type_all) * 100
                            }%`,
                          }}
                        >
                          {percent(item.type_other, item.type_all)}
                        </div>
                      </div>
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </section>
      {!isMobile && <RightView />}
    </main>
  );
}
