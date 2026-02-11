"use client";

import HowtoCalc1 from "public/images/howto-kepco-calc-1.png";
import HowtoCalc2 from "public/images/howto-kepco-calc-2.png";
import HowtoCalc3 from "public/images/howto-kepco-calc-3.png";
import HowtoCalc4 from "public/images/howto-kepco-calc-4.png";
import RightView from "@/components/RightView";
import { useIsMobile } from "@/libs/client/useIsMobile";
import Link from "next/link";
import Image from "next/image";

export default function Info() {
  const isMobile = useIsMobile();
  return (
    <main className="flex px-[6vw] my-[4vw] sm:gap-[48px] sm:px-[96px] sm:my-[30px] mt-[27.5vw] sm:mt-[110px]">
      {!isMobile && (
        <aside className="flex-none w-[20vw] h-auto min-w-[311px] hidden sm:block">
          <div className="flex justify-between items-center mb-[12px]">
            <h2 className="text-[20px] font-bold text-[#3e3e3e]">
              전기요금 설명회 일정
            </h2>
          </div>
          <hr />
          <ul>
            <li className="mb-[20px] first:mt-[12px] last:mb-0">
              <h3 className="text-[18px] font-bold text-[#3e3e3e] mb-[12px]">
                2023년 11월 11일
              </h3>
              <table className="w-[100%] border-r-[1px] border-t-[1px] border-[#d8d8d8] text-center text-[15px]">
                <thead>
                  <tr className="bg-[#fafafa] text-[#5f5f5f]">
                    <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                      유형
                    </th>
                    <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                      대상
                    </th>
                    <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                      연사
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                      오프라인
                    </td>
                    <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                      일반인
                    </td>
                    <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                      투파더
                    </td>
                  </tr>
                </tbody>
              </table>
              <p className="text-[14px] mt-[10px] text-[#5e5e5e]">
                장소 : 전주종합경기장
              </p>
              <p className="text-[14px] mt-[5px] mb-[12px] text-[#5e5e5e]">
                문의 : 063-905-4100(전주시에너지센터)
              </p>
              <hr />
            </li>
            <li className="mb-[20px] first:mt-[12px] last:mb-0">
              <h3 className="text-[18px] font-bold text-[#3e3e3e] mb-[12px]">
                2022년 6월 9일
              </h3>
              <table className="w-[100%] border-r-[1px] border-t-[1px] border-[#d8d8d8] text-center text-[15px]">
                <thead>
                  <tr className="bg-[#fafafa] text-[#5f5f5f]">
                    <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                      유형
                    </th>
                    <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                      대상
                    </th>
                    <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                      연사
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                      오프라인
                    </td>
                    <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                      관내 관리소장
                    </td>
                    <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                      투파더
                    </td>
                  </tr>
                </tbody>
              </table>
              <p className="text-[14px] mt-[10px] text-[#5e5e5e]">
                장소 : 전주시에너지센터
              </p>
              <p className="text-[14px] mt-[5px] mb-[12px] text-[#5e5e5e]">
                문의 : 063-905-4100(전주시에너지센터)
              </p>
              <hr />
            </li>
          </ul>
        </aside>
      )}
      <section className="flex-none w-[100%] sm:w-[45vw] h-auto sm:min-w-[622px]">
        <article>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-[3vw] sm:mb-[12px]">
            <h2 className="text-[4.5vw] sm:text-[20px] font-bold text-[#3e3e3e]">
              전기요금 영상
            </h2>
          </div>
          <hr />
          <ul className="flex items-center justify-around mt-[5vw] mb-[12vw] sm:mt-[20px] sm:mb-[50px]">
            {[
              [
                "https://youtu.be/3AaSR859sLQ",
                "전기요금 항목별로 다 알려드립니다",
              ],
              ["https://youtu.be/OtLdK0Upn-o", "흔한 전기요금 오해 TOP3"],
            ].map((url) => (
              <li key={url[0].slice(17)} className="w-[45%] sm:w-[48%]">
                <Link href={url[0]} target="_blank">
                  <div
                    className="aspect-video mb-[10px] rounded-[5px] bg-center bg-[length:100%] transition-all hover:bg-[length:105%] duration-300"
                    style={{
                      backgroundImage: `url('/images/${url[0].slice(17)}.jpg')`,
                    }}
                  />
                  <h3 className="text-[4vw] mb-[0.5vw] sm:text-[18px] sm:mb-[2px] font-bold text-[#3e3e3e]">
                    {url[1]}
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
        </article>
        <article>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-[3vw] sm:mb-[12px]">
            <h2 className="text-[4.5vw] sm:text-[20px] font-bold text-[#3e3e3e]">
              전기요금 계산기 사용법
            </h2>
          </div>
          <hr />
          <div className="my-[20px] flex flex-col gap-4 text-[#3e3e3e]">
            <p>
              <Link
                className="underline text-blue-600 cursor-pointer font-bold"
                target="_blank"
                href="https://online.kepco.co.kr/PRM033D00"
              >
                1. 이 글자를 클릭해서 전기요금계산기에 접속하세요.
              </Link>
              <span className="ml-2 text-[80%] text-gray-700">
                ⬅️⬅️⬅️ 클릭!
              </span>
            </p>
            <p>2. 계약종별을 선택하세요. 전기요금 고지서 참고</p>
            <Image
              className="w-[100vw] sm:w-[500px]"
              src={HowtoCalc1}
              alt="계산기 사용법 사진 1"
            />
            <p>
              3. 해당하는 복지할인 항목을 찾아 선택하세요.{" "}
              <span className="font-bold">대부분은 해당사항 없어요.</span>
            </p>
            <Image
              className="w-[100vw] sm:w-[500px]"
              src={HowtoCalc2}
              alt="계산기 사용법 사진 2"
            />
            <p>4. 달력 아이콘을 눌러 사용기간을 선택, 사용량을 입력하세요.</p>
            <Image
              className="w-[100vw] sm:w-[500px]"
              src={HowtoCalc3}
              alt="계산기 사용법 사진 3"
            />
            <p>5. 요금계산 버튼을 클릭하고 결과를 확인하세요.</p>
            <Image
              className="w-[100vw] sm:w-[500px]"
              src={HowtoCalc4}
              alt="계산기 사용법 사진 4"
            />
          </div>
          <div className="flex w-[100%] my-[5vw] sm:my-[20px]"></div>
        </article>
        <article>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-[3vw] sm:mb-[12px]">
            <h2 className="text-[4.5vw] sm:text-[20px] font-bold text-[#3e3e3e]">
              전기요금 항목별 비중
            </h2>
            <h5 className="text-[3.5vw] sm:text-[16px] text-[#5e5e5e]">
              2023년 9월, 주택용 저압 기준
            </h5>
          </div>
          <hr />
          <div className="flex w-[100%] my-[5vw] sm:my-[20px]">
            <div className="w-[1.9%] bg-[#FF3131] text-white font-bold text-center py-[1.25vw] sm:py-[5px]">
              A
            </div>
            <div className="w-[78%] bg-[#FF8A31] text-white font-bold text-center py-[1.25vw] sm:py-[5px]">
              B
            </div>
            <div className="w-[5.2%] bg-[#FFC931] text-white font-bold text-center py-[1.25vw] sm:py-[5px]">
              C
            </div>
            <div className="w-[2.9%] bg-[#58D582] text-white font-bold text-center py-[1.25vw] sm:py-[5px]">
              D
            </div>
            <div className="w-[8.8%] bg-[#317EFF] text-white font-bold text-center py-[1.25vw] sm:py-[5px]">
              E
            </div>
            <div className="w-[3.2%] bg-[#6E2FCD] text-white font-bold text-center py-[1.25vw] sm:py-[5px]">
              F
            </div>
          </div>
          <div className="mb-[3.75vw] sm:mb-[15px]">
            <div className="flex items-center gap-[1.25vw] mb-[2vw] sm:gap-[5px] sm:mb-[8px]">
              <div className="w-[2.5vw] h-[2.5vw] sm:w-[10px] sm:h-[10px] rounded-full bg-[#FF3131]"></div>
              <h3 className="text-[4vw] sm:text-[16px] font-bold text-[#3e3e3e]">
                A. 기본요금 [1.9%]
              </h3>
            </div>
            <div className="flex flex-col gap-[1.75vw] text-[3.75vw] sm:gap-[5px] sm:text-[15px] text-[#5e5e5e]">
              <span>· 기본적으로 부과되는 요금</span>
              <span>· 전력소비량이 많을수록 비싸요</span>
              <span>· 소비량 200㎾h 이하 : 990원</span>
              <span>· 소비량 201~400㎾h : 1,260원</span>
              <span>· 소비량 401㎾h 이상 : 6,060원</span>
            </div>
          </div>
          <hr />
          <div className="my-[3.75vw] sm:my-[15px]">
            <div className="flex items-center gap-[1.25vw] mb-[2vw] sm:gap-[5px] sm:mb-[8px]">
              <div className="w-[2.5vw] h-[2.5vw] sm:w-[10px] sm:h-[10px] rounded-full bg-[#FF8A31]"></div>
              <h3 className="text-[4vw] sm:text-[16px] font-bold text-[#3e3e3e]">
                B. 전력량요금 [78.0%]
              </h3>
            </div>
            <div className="flex flex-col gap-[1.75vw] text-[3.75vw] sm:gap-[5px] sm:text-[15px] text-[#5e5e5e]">
              <span>· 전력소비량에 비례해서 부과되는 요금</span>
              <span>· 전력소비량이 많을수록 단가 상승</span>
              <span>· 소비량 200㎾h 이하 : 105원/㎾h</span>
              <span>· 소비량 201~400㎾h : 174원/㎾h</span>
              <span>· 소비량 401㎾h 이상 : 242.3원/㎾h</span>
            </div>
          </div>
          <hr />
          <div className="my-[3.75vw] sm:my-[15px]">
            <div className="flex items-center gap-[1.25vw] mb-[2vw] sm:gap-[5px] sm:mb-[8px]">
              <div className="w-[2.5vw] h-[2.5vw] sm:w-[10px] sm:h-[10px] rounded-full bg-[#FFC931]"></div>
              <h3 className="text-[4vw] sm:text-[16px] font-bold text-[#3e3e3e]">
                C. 기후환경요금 [5.2%]
              </h3>
            </div>
            <div className="flex flex-col gap-[1.75vw] text-[3.75vw] sm:gap-[5px] sm:text-[15px] text-[#5e5e5e]">
              <span>
                · 환경적으로 깨끗하고 안전한 에너지 제공에 소요되는 비용
              </span>
              <span>· RPS, ETS, 석탄발전 감축비용이 포함</span>
              <span>· 전력량에 비례하여 부과</span>
              <span>· ㎾h당 9.3원</span>
            </div>
          </div>
          <hr />
          <div className="my-[3.75vw] sm:my-[15px]">
            <div className="flex items-center gap-[1.25vw] mb-[2vw] sm:gap-[5px] sm:mb-[8px]">
              <div className="w-[2.5vw] h-[2.5vw] sm:w-[10px] sm:h-[10px] rounded-full bg-[#58D582]"></div>
              <h3 className="text-[4vw] sm:text-[16px] font-bold text-[#3e3e3e]">
                D. 연료비조정요금 [2.9%]
              </h3>
            </div>
            <div className="flex flex-col gap-[1.75vw] text-[3.75vw] sm:gap-[5px] sm:text-[15px] text-[#5e5e5e]">
              <span>
                · 연료비 수입가격 변동분을 반영하는 조정적 성격의 요금
              </span>
              <span>· 유연탄, 천연가스, BC유 가격을 분기별로 반영</span>
              <span>· 전력량에 비례하여 부과</span>
              <span>· ㎾h당 ±5원</span>
            </div>
          </div>
          <hr />
          <div className="my-[3.75vw] sm:my-[15px]">
            <div className="flex items-center gap-[1.25vw] mb-[2vw] sm:gap-[5px] sm:mb-[8px]">
              <div className="w-[2.5vw] h-[2.5vw] sm:w-[10px] sm:h-[10px] rounded-full bg-[#317EFF]"></div>
              <h3 className="text-[4vw] sm:text-[16px] font-bold text-[#3e3e3e]">
                E. 부가가치세 [8.8%]
              </h3>
            </div>
            <div className="flex flex-col gap-[1.75vw] text-[3.75vw] sm:gap-[5px] sm:text-[15px] text-[#5e5e5e]">
              <span>· 상기 4가지 항목을 더한 값의 10% 만큼 부과</span>
            </div>
          </div>
          <hr />
          <div className="my-[3.75vw] sm:my-[15px]">
            <div className="flex items-center gap-[1.25vw] mb-[2vw] sm:gap-[5px] sm:mb-[8px]">
              <div className="w-[2.5vw] h-[2.5vw] sm:w-[10px] sm:h-[10px] rounded-full bg-[#622FCD]"></div>
              <h3 className="text-[4vw] sm:text-[16px] font-bold text-[#3e3e3e]">
                F. 전력기금 [3.2%]
              </h3>
            </div>
            <div className="flex flex-col gap-[1.75vw] text-[3.75vw] sm:gap-[5px] sm:text-[15px] text-[#5e5e5e]">
              <span>
                · 전력수요관리, 전력원개발촉진, 도서벽지전력공급지원,
                대체에너지생산지원 등의 용도로 사용
              </span>
              <span>
                · 부가가치세 제외 상기 4가지 항목을 더한 값의 3.7% 만큼 부과
              </span>
            </div>
          </div>
        </article>
      </section>
      {!isMobile && <RightView />}
    </main>
  );
}
