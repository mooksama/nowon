import Link from "next/link";

export default function RightView() {
  return (
    <aside className="flex-none w-[20vw] h-auto min-w-[311px] hidden sm:block">
      <div className="w-[70%] mx-auto mb-[60px] box-border shadow-sm">
        <div className="py-[12px] pt-[14px] text-center mb-[-1px] bg-[#e42239] text-[18px] font-bold text-white">
          바로가기
        </div>
        <Link
          className="block py-[12px] text-center border-[1px] border-[#e5e5e5] mb-[-1px] text-[16px] hover:bg-[#fafafa] text-[#3e3e3e]"
          href="/info"
        >
          전기요금계산기
        </Link>
        <Link
          className="block py-[12px] text-center border-[1px] border-[#e5e5e5] mb-[-1px] text-[16px] hover:bg-[#fafafa] text-[#3e3e3e]"
          target="_blank"
          href="https://www.jeonju.go.kr/"
        >
          전주시청
        </Link>
        <Link
          className="block py-[12px] text-center border-[1px] border-[#e5e5e5] mb-[-1px] text-[16px] hover:bg-[#fafafa] text-[#3e3e3e]"
          target="_blank"
          href="http://www.eturn.or.kr/"
        >
          전주시에너지센터
        </Link>
        <Link
          className="block py-[12px] text-center border-[1px] border-[#e5e5e5] mb-[-1px] text-[16px] hover:bg-[#fafafa] text-[#3e3e3e]"
          target="_blank"
          href="https://www.greenremodeling.or.kr/"
        >
          그린리모델링센터
        </Link>
        <Link
          className="block py-[12px] text-center border-[1px] border-[#e5e5e5] mb-[-1px] text-[16px] hover:bg-[#fafafa] text-[#3e3e3e]"
          target="_blank"
          href="https://www.knrec.or.kr/biz/main/main.do"
        >
          신재생에너지센터
        </Link>
        <Link
          className="block py-[12px] text-center border-[1px] border-[#e5e5e5] text-[16px] hover:bg-[#fafafa] text-[#3e3e3e]"
          target="_blank"
          href="https://en-ter.co.kr/ec/apply/info/info.do"
        >
          한전에너지캐시백
        </Link>
      </div>
      <h2 className="text-[20px] font-bold mb-[12px] text-[#3e3e3e]">
        전주시에너지센터 유튜브
      </h2>
      <hr />
      <ul>
        {[
          [
            "https://youtu.be/3AaSR859sLQ",
            "제로에너지 그린리모델링, 전주시에너지센터 랜선 투어!",
          ],
          [
            "https://youtu.be/OtLdK0Upn-o",
            "탄소중립의 열쇠, 건물분야! 건물 탄소중립이란?",
          ],
          [
            "https://youtu.be/M2LYX-OmRwU",
            "태양광 나도 한번 해볼까? (어떻게 해🌞? 이렇게 해🌞!) Ep3. 나에게 맞는 태양광은?",
          ],
          [
            "https://youtu.be/lh6taufqh_U",
            "[에너지 서포터즈 시너지] Ep4. 함께해요! 에코 크리스마스",
          ],
          [
            "https://youtu.be/Lc7cfN1vO4w",
            "[에너지 서포터즈 시너지] Ep3. 시너지가 소개하는 전기 에너지 줄이기",
          ],
          [
            "https://youtu.be/ujNxwoKDv8s",
            "[에너지 서포터즈 시너지] Ep2. 걷기의 중요성, 함께 알아봐요!",
          ],
        ].map((url) => (
          <li
            key={url[0].slice(17)}
            className="mb-[20px] first:mt-[20px] last:mb-0"
          >
            <Link href={url[0]} target="_blank">
              <div
                className="w-50 h-50 aspect-video mb-[10px] rounded-[5px] bg-center bg-[length:100%] transition-all hover:bg-[length:105%] duration-300"
                style={{
                  backgroundImage: `url('/images/${url[0].slice(17)}.jpg')`,
                }}
              />
              <h3 className="text-[18px] font-bold mb-[2px] text-[#3e3e3e]">
                {url[1]}
              </h3>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
