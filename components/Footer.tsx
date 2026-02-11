"use client";

import Image from "next/image";
import JeonjuLogo from "public/images/jeonju-logo.svg";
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
          src={JeonjuLogo}
          alt="전주시 에너지 정보 플랫폼"
          className="mb-[6vw] flex-none w-[30vw]"
        />
        <div className="flex gap-[4vw] flex-none">
          <Link href="https://www.instagram.com/e_center_jj/" target="_blank">
            <Image
              src={InstagramLogo}
              alt="전주시에너지센터 인스타그램"
              className="w-[10vw] h-[10vw] hover:opacity-60"
            />
          </Link>
          <Link
            href="https://www.youtube.com/@user-qg5mq3kv7d/featured"
            target="_blank"
          >
            <Image
              src={YoutubeLogo}
              alt="전주시에너지센터 유튜브"
              className="w-[10vw] h-[10vw] hover:opacity-60"
            />
          </Link>
          <Link href="https://www.facebook.com/jjecenter" target="_blank">
            <Image
              src={FacebookLogo}
              alt="전주시에너지센터 페이스북"
              className="w-[10vw] h-[10vw] hover:opacity-60"
            />
          </Link>
        </div>
      </div>
      <h5 className="mb-[5px] text-[#7f7f7f] text-[3.5vw]">
        <span className="font-bold">사회적기업 투파더</span>
        <br />
        <span className="text-[3vw]">
          경기도 성남시 분당구 분당내곡로 117 그레이츠판교 4층
        </span>
      </h5>
      <h5 className="mb-[20px] text-[#7f7f7f] text-[3.5vw]">
        <span className="font-bold">전주시에너지센터</span>
        <br />
        <span className="text-[3vw]">전라북도 전주시 완산구 현무3길 77-50</span>
      </h5>
      <h5 className="pt-[4vw] border-t-[1px] border-[#d8d8d8] text-[3.5vw] text-[#7f7f7f]">
        ⓒ 2023. ToFather Corp. All Rights Reserved.
      </h5>
    </footer>
  ) : (
    <footer className="hidden sm:block px-[96px] pt-[30px] pb-[30px] bg-[#fcfcfc] border-[#e5e5e5] border-t-[1px] flex-none min-w-[1536px]">
      <div className="flex justify-between items-start flex-none">
        <Image
          src={JeonjuLogo}
          alt="전주시 에너지 정보 플랫폼"
          className="mb-[30px] flex-none"
        />
        <div className="flex gap-[30px] flex-none">
          <Link href="https://www.instagram.com/e_center_jj/" target="_blank">
            <Image
              src={InstagramLogo}
              alt="전주시에너지센터 인스타그램"
              className="w-[40px] h-[40px] hover:opacity-60"
            />
          </Link>
          <Link
            href="https://www.youtube.com/@user-qg5mq3kv7d/featured"
            target="_blank"
          >
            <Image
              src={YoutubeLogo}
              alt="전주시에너지센터 유튜브"
              className="w-[40px] h-[40px] hover:opacity-60"
            />
          </Link>
          <Link href="https://www.facebook.com/jjecenter" target="_blank">
            <Image
              src={FacebookLogo}
              alt="전주시에너지센터 페이스북"
              className="w-[40px] h-[40px] hover:opacity-60"
            />
          </Link>
        </div>
      </div>
      <h5 className="mb-[5px] text-[#7f7f7f] text-[14px]">
        사회적기업투파더 | 경기도 성남시 분당구 분당내곡로 117 그레이츠판교 4층
      </h5>
      <h5 className="mb-[20px] text-[#7f7f7f] text-[14px]">
        전주시에너지센터 | 전라북도 전주시 완산구 현무3길 77-50
      </h5>
      <h5 className="pt-[20px] border-t-[1px] border-[#d8d8d8] text-[14px] text-[#7f7f7f]">
        ⓒ 2023. ToFather Corp. All Rights Reserved.
      </h5>
    </footer>
  );
}
