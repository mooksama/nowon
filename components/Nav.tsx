"use client";

import Image from "next/image";
import JeonjuLogo from "public/images/jeonju-logo.svg";
import JeonjuLogoAlone from "public/images/jeonju-logo-alone.svg";
import Weather from "./Weather";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useIsMobile } from "@/libs/client/useIsMobile";

export default function Nav() {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const [hamburgerClicked, setHamburgerClicked] = useState(false);
  const onHamburgerClick = () => {
    setHamburgerClicked((prev) => !prev);
  };
  useEffect(() => {
    setHamburgerClicked(false);
  }, [pathname]);
  return isMobile ? (
    <header className="flex sm:hidden items-center justify-between px-[5vw] h-[20vw] min-w-[100vw] bg-white fixed top-0 left-0 right-0 shadow-md z-50">
      <Link href="/" className="cursor-pointer">
        <Image src={JeonjuLogo} alt="메인 로고" className="w-[30vw]" />
      </Link>
      <div>
        <svg
          onClick={onHamburgerClick}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-[8vw] h-[8vw] text-[#3e3e3e] relative"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
        {hamburgerClicked && (
          <nav>
            {" "}
            <ul
              id="nav"
              className="text-[#3e3e3e] w-[100vw] absolute top-[20vw] right-0 text-center bg-white shadow-md"
            >
              <li>
                <Link
                  href="/"
                  className={`${
                    pathname == "/" && "text-[#e6233a]"
                  } border-t-[1px] border-[#e5e5e5] hover:text-[#e6233a] cursor-pointer block px-[6vw] py-[4vw]`}
                >
                  홈
                </Link>
              </li>
              <li>
                <Link
                  href="/region"
                  className={`${
                    pathname == "/region" && "text-[#e6233a]"
                  } border-t-[1px] border-[#e5e5e5] hover:text-[#e6233a] cursor-pointer block px-[6vw] py-[4vw]`}
                >
                  지역에너지
                </Link>
              </li>
              <li>
                <Link
                  href="/place"
                  className={`${
                    pathname == "/place" && "text-[#e6233a]"
                  } border-t-[1px] border-[#e5e5e5] hover:text-[#e6233a] cursor-pointer block px-[6vw] py-[4vw]`}
                >
                  단지분석
                </Link>
              </li>
              <li>
                <Link
                  href="/solar"
                  className={`${
                    pathname == "/solar" && "text-[#e6233a]"
                  } border-t-[1px] border-[#e5e5e5] hover:text-[#e6233a] cursor-pointer block px-[6vw] py-[4vw]`}
                >
                  햇빛발전소
                </Link>
              </li>
              <li>
                <Link
                  href="/campaign"
                  className={`${
                    pathname == "/campaign" && "text-[#e6233a]"
                  } border-t-[1px] border-[#e5e5e5] hover:text-[#e6233a] cursor-pointer block px-[6vw] py-[4vw]`}
                >
                  에너지 캠페인
                </Link>
              </li>
              <li>
                <Link
                  href="/info"
                  className={`${
                    pathname == "/info" && "text-[#e6233a]"
                  } border-t-[1px] border-[#e5e5e5] hover:text-[#e6233a] cursor-pointer block px-[6vw] py-[4vw]`}
                >
                  전기요금 바로알기
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  ) : (
    <header className="hidden sm:flex items-center justify-between px-[96px] h-[80px] min-w-[1536px] bg-white fixed top-0 left-0 right-0 shadow-md z-50">
      <Link href="/" className="cursor-pointer">
        <Image src={JeonjuLogo} alt="메인 로고" className="mr-[60px]" />
      </Link>
      <nav>
        {" "}
        <ul
          id="nav"
          className="flex items-center gap-[30px] flex-none text-[#3e3e3e]"
        >
          <li>
            <Link
              href="/"
              className={`${
                pathname == "/" && "text-[#e6233a]"
              } border-b-[3px] border-transparent py-6 px-2 hover:text-[#e6233a] cursor-pointer`}
            >
              홈
            </Link>
          </li>
          <li>
            <Link
              href="/region"
              className={`${
                pathname == "/region" && "text-[#e6233a]"
              } border-b-[3px] border-transparent py-6 px-2 hover:text-[#e6233a] cursor-pointer`}
            >
              지역에너지
            </Link>
          </li>
          <li>
            <Link
              href="/place"
              className={`${
                pathname == "/place" && "text-[#e6233a]"
              } border-b-[3px] border-transparent py-6 px-2 hover:text-[#e6233a] cursor-pointer`}
            >
              단지분석
            </Link>
          </li>
          <li>
            <Link
              href="/solar"
              className={`${
                pathname == "/solar" && "text-[#e6233a]"
              } border-b-[3px] border-transparent py-6 px-2 hover:text-[#e6233a] cursor-pointer`}
            >
              햇빛발전소
            </Link>
          </li>
          <li>
            <Link
              href="/campaign"
              className={`${
                pathname == "/campaign" && "text-[#e6233a]"
              } border-b-[3px] border-transparent py-6 px-2 hover:text-[#e6233a] cursor-pointer`}
            >
              에너지 캠페인
            </Link>
          </li>
          <li>
            <Link
              href="/info"
              className={`${
                pathname == "/info" && "text-[#e6233a]"
              } border-b-[3px] border-transparent py-6 px-2 hover:text-[#e6233a] cursor-pointer`}
            >
              전기요금 바로알기
            </Link>
          </li>
        </ul>
      </nav>
      <ul id="aux-menu" className="flex items-center gap-[30px] flex-none">
        <li>
          <Weather />
        </li>
      </ul>
    </header>
  );
}
