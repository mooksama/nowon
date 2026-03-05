"use client";

import Image from "next/image";
import NowonLogo from "public/images/nowon-logo.svg";
import NowonLogoAlone from "public/images/nowon-logo-alone.svg";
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
        <Image src={NowonLogoAlone} alt="메인 로고" className="w-[11vw]" />
      </Link>
      <Weather />
      <div>
        <svg
          onClick={onHamburgerClick}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-[8vw] h-[8vw] ml-[2vw] text-[#3e3e3e] relative"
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
                    pathname == "/" && "text-[#3D62AD]"
                  } border-t-[1px] border-[#e5e5e5] hover:text-[#3D62AD] cursor-pointer block px-[6vw] py-[4vw]`}
                >
                  현황
                </Link>
              </li>
              <li>
                <Link
                  href="/yoy"
                  className={`${
                    pathname == "/yoy" && "text-[#3D62AD]"
                  } border-t-[1px] border-[#e5e5e5] hover:text-[#3D62AD] cursor-pointer block px-[6vw] py-[4vw]`}
                >
                  전년도 비교
                </Link>
              </li>
              <li>
                <Link
                  href="/place"
                  className={`${
                    pathname == "/place" && "text-[#3D62AD]"
                  } border-t-[1px] border-[#e5e5e5] hover:text-[#3D62AD] cursor-pointer block px-[6vw] py-[4vw]`}
                >
                  시설별 정보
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
        <Image src={NowonLogo} alt="메인 로고" className="mr-[60px]" />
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
                pathname == "/" && "text-[#3D62AD]"
              } border-b-[3px] border-transparent py-6 px-2 hover:text-[#3D62AD] cursor-pointer`}
            >
              현황
            </Link>
          </li>
          <li>
            <Link
              href="/yoy"
              className={`${
                pathname == "/yoy" && "text-[#3D62AD]"
              } border-b-[3px] border-transparent py-6 px-2 hover:text-[#3D62AD] cursor-pointer`}
            >
              전년도 비교
            </Link>
          </li>
          <li>
            <Link
              href="/place"
              className={`${
                pathname == "/place" && "text-[#3D62AD]"
              } border-b-[3px] border-transparent py-6 px-2 hover:text-[#3D62AD] cursor-pointer`}
            >
              시설별 정보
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
