"use client";

import { calculateCashback } from "@/libs/client/utils";
import { RankResponse } from "@/types";
import useSWR from "swr";

export default function Rank() {
  const fetcher = (url: string) => fetch(url).then((r) => r.json());
  const { data } = useSWR<RankResponse>(`/place/api`, fetcher);
  return (
    <aside className="flex-none w-[20vw] h-auto min-w-[311px] hidden sm:block">
      <h2 className="text-[20px] font-bold text-[#3e3e3e] mb-[12px]">
        전주시 공동주택 전기절감 순위
      </h2>
      <hr />
      <ul>
        {data?.top10ConsumptionDiff.map((item, index) => (
          <li
            key={item.apartment_id}
            className="mb-[20px] first:mt-[12px] last:mb-0"
          >
            <h3 className="text-[18px] font-bold mb-[2px] text-[#3e3e3e]">
              {index + 1}위 {item.name}
            </h3>
            <p className="text-[14px] mb-[12px] text-[#5e5e5e]">
              {item.address}
            </p>
            <table className="w-[100%] border-r-[1px] border-t-[1px] border-[#d8d8d8] text-center text-[15px]">
              <thead>
                <tr className="bg-[#fafafa] text-[#5e5e5e]">
                  <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                    2021
                  </th>
                  <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                    2022
                  </th>
                  <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                    절감량
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-[#3e3e3e]">
                  <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                    {item.consumption2021.toLocaleString("ko-kr")}
                  </td>
                  <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                    {item.consumption2022.toLocaleString("ko-kr")}
                  </td>
                  <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                    {item.increased.toLocaleString("ko-kr")}
                  </td>
                </tr>
              </tbody>
            </table>
            <div>
              <p className="text-[14px] my-[10px] text-[#5e5e5e]">
                에너지캐시백 참여 시
                <span className="text-[#e6233a]">
                  {" "}
                  {calculateCashback(item.increased)}원 환급
                </span>{" "}
                예상
              </p>
              <hr />
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
