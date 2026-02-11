"use client";

import {
  adjustDigitWithoutUnit,
  fetcher,
  percentIncreaseRate,
} from "@/libs/client/utils";
import useSWR from "swr";

export default function SideStatus({ type }: { type: string }) {
  const { data } = useSWR(`/region/api`, fetcher);
  const list = [
    {
      name: "주택용",
      color: "#009dff",
    },
    {
      name: "산업용",
      color: "#e52439",
    },
    {
      name: "일반용",
      color: "#71c392",
    },
    {
      name: "기타",
      color: "#fcc046",
    },
  ];
  return (
    <ul>
      {list.map((item, index) => (
        <li key={index} className="mb-[20px] first:mt-[12px] last:mb-0">
          <div className="flex items-center gap-[5px] mb-[12px]">
            <div
              className={`w-[12px] h-[12px] rounded-full mb-[3px]`}
              style={{ backgroundColor: item.color }}
            ></div>
            <h3 className="text-[18px] font-bold text-[#3e3e3e]">
              {item.name}
            </h3>
          </div>
          <table className="w-[100%] border-r-[1px] border-t-[1px] border-[#d8d8d8] text-center text-[15px]">
            <thead>
              <tr className="bg-[#fafafa] text-[#5f5f5f]">
                <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                  2021
                </th>
                <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                  2022
                </th>
                <th className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                  증감률
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                  {type === "elec"
                    ? adjustDigitWithoutUnit(Number(data?.elecList[0][index]))
                    : adjustDigitWithoutUnit(Number(data?.gasList[0][index]))}
                </td>
                <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                  {type === "elec"
                    ? adjustDigitWithoutUnit(Number(data?.elecList[1][index]))
                    : adjustDigitWithoutUnit(Number(data?.gasList[1][index]))}
                </td>
                <td className="p-[8px] border-l-[1px] border-b-[1px] border-[#d8d8d8] text-center">
                  {type === "elec"
                    ? percentIncreaseRate(
                        Number(data?.elecList[1][index]),
                        Number(data?.elecList[0][index])
                      )
                    : percentIncreaseRate(
                        Number(data?.gasList[1][index]),
                        Number(data?.gasList[0][index])
                      )}
                </td>
              </tr>
            </tbody>
          </table>
        </li>
      ))}
    </ul>
  );
}
