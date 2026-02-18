"use client";

import Image from "next/image";
import NowonLogo from "public/images/nowon-logo.svg";
import InstagramLogo from "public/images/footer-instagram.svg";
import YoutubeLogo from "public/images/footer-youtube.svg";
import FacebookLogo from "public/images/footer-facebook.svg";
import Link from "next/link";
import { useIsMobile } from "@/libs/client/useIsMobile";

export default function Footer() {
  const isMobile = useIsMobile();
  return isMobile ? (
    <footer className="block sm:hidden p-[6vw] w-[100vw] bg-[#fcfcfc] border-[#e5e5e5] border-t-[1px] flex-none">
      <div className="flex justify-between items-start flex-none">
        <Image
          src={NowonLogo}
          alt="노원구 에너지 모니터링 시스템"
          className="mb-[6vw] flex-none w-[30vw]"
        />
        <div className="flex gap-[4vw] flex-none">
          <Link href="" target="_blank">
            <Image
              src={InstagramLogo}
              alt="TBD 인스타그램"
              className="w-[10vw] h-[10vw] hover:opacity-60"
            />
          </Link>
          <Link href="" target="_blank">
            <Image
              src={YoutubeLogo}
              alt="TBD 유튜브"
              className="w-[10vw] h-[10vw] hover:opacity-60"
            />
          </Link>
          <Link href="" target="_blank">
            <Image
              src={FacebookLogo}
              alt="TBD 페이스북"
              className="w-[10vw] h-[10vw] hover:opacity-60"
            />
          </Link>
        </div>
      </div>
      <h5 className="mb-[5px] text-[#7f7f7f] text-[3.5vw]">
        <span className="font-bold">TBD</span>
        <br />
        <span className="text-[3vw]">TBD</span>
      </h5>
      <h5 className="pt-[4vw] border-t-[1px] border-[#d8d8d8] text-[3.5vw] text-[#7f7f7f]">
        ⓒ 2026. TBD. All Rights Reserved.
      </h5>
    </footer>
  ) : (
    <footer className="hidden sm:block px-[96px] pt-[30px] pb-[30px] bg-[#fcfcfc] border-[#e5e5e5] border-t-[1px] flex-none min-w-[1536px]">
      <div className="flex justify-between items-start flex-none">
        <Image
          src={NowonLogo}
          alt="노원구 에너지 모니터링 시스템"
          className="mb-[30px] flex-none"
        />
        <div className="flex gap-[30px] flex-none">
          <Link href="" target="_blank">
            <Image
              src={InstagramLogo}
              alt="TBD 인스타그램"
              className="w-[40px] h-[40px] hover:opacity-60"
            />
          </Link>
          <Link href="" target="_blank">
            <Image
              src={YoutubeLogo}
              alt="TBD 유튜브"
              className="w-[40px] h-[40px] hover:opacity-60"
            />
          </Link>
          <Link href="" target="_blank">
            <Image
              src={FacebookLogo}
              alt="TBD 페이스북"
              className="w-[40px] h-[40px] hover:opacity-60"
            />
          </Link>
        </div>
      </div>
      <h5 className="mb-[5px] text-[#7f7f7f] text-[14px]">TBD | TBD</h5>
      <h5 className="pt-[20px] border-t-[1px] border-[#d8d8d8] text-[14px] text-[#7f7f7f]">
        ⓒ 2026. TBD. All Rights Reserved.
      </h5>
    </footer>
  );
}
