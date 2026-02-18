export default function Home() {
  return (
    <main className="bg-white">
      <section
        className="bg-slate-300 h-[30vw] sm:h-[250px] flex bg-center flex-col justify-center items-center w-[100vw] mt-[20vw] sm:min-w-[1536px] sm:mt-[80px] bg"
        style={{
          backgroundImage: `url('/images/nowon-bg.png')`,
          backgroundPositionY: `-310px`,
        }}
      >
        <p className="text-white text-[5.5vw] sm:text-[36px] font-bold flex-none">
          노원구 에너지 모니터링 시스템
        </p>
      </section>
      <div className="flex sm:gap-[48px] sm:px-[96px] sm:my-[30px] sm:min-w-[1536px] justify-center">
        <section className="flex-none w-[100vw] sm:w-[45vw] sm:min-w-[622px] h-auto"></section>
      </div>
    </main>
  );
}
