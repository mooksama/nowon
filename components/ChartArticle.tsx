"use client";

import { useIsMobile } from "@/libs/client/useIsMobile";
import { ChartArticleProps } from "@/types";

export default function ChartArticle({
  title,
  auxInfo,
  children,
  isMultiChart,
}: ChartArticleProps) {
  const isMobile = useIsMobile();
  return (
    <article>
      <div className="flex flex-col mb-[12px] sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-[4.5vw] sm:text-[20px] font-bold text-[#3e3e3e]">
          {title}
        </h2>
        <h5 className="text-[3.5vw] sm:text-[16px] text-[#5e5e5e]">
          {auxInfo}
        </h5>
      </div>
      {!isMobile && <hr />}
      {!isMultiChart ? (
        <>{children}</>
      ) : (
        <div className="mt-0 mb-[8vw] sm:mt-[20px] sm:mb-[50px] w-[100%]">
          {children}
        </div>
      )}
    </article>
  );
}
