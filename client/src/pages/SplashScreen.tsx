export const SplashScreen = (): JSX.Element => {
  return (
    <div className="bg-pulse-orange50 w-full min-w-[375px] min-h-[812px] relative flex flex-col">
      {/* Status Bar */}
      <div className="w-full h-11 overflow-hidden relative flex-shrink-0">
        {/* Time */}
        <img
          className="absolute top-[calc(50.00%_-_6px)] left-8 w-[31px] h-3"
          alt="Vector"
          src="/figmaAssets/vector-4.svg"
        />
        {/* Signal bars */}
        <img
          className="absolute top-[18px] left-[308px] w-1 h-[11px]"
          alt="Vector"
          src="/figmaAssets/vector-2.svg"
        />
        <img
          className="absolute top-5 left-[302px] w-1 h-[9px]"
          alt="Vector"
          src="/figmaAssets/vector-3.svg"
        />
        <img
          className="absolute top-[22px] left-[298px] w-1 h-[7px]"
          alt="Vector"
          src="/figmaAssets/vector-3.svg"
        />
        <img
          className="absolute top-6 left-[292px] w-1 h-[5px]"
          alt="Vector"
          src="/figmaAssets/vector.svg"
        />
        {/* Battery */}
        <img
          className="absolute w-[6.75%] h-[30.30%] top-[37.12%] left-[89.33%]"
          alt="Battery"
          src="/figmaAssets/battery.png"
        />
        {/* Wifi */}
        <img
          className="absolute top-[18px] left-[315px] w-4 h-[9px]"
          alt="Vector"
          src="/figmaAssets/vector-1.svg"
        />
      </div>

      {/* Center content */}
      <div className="flex-1 flex items-center justify-center">
        <div className="flex flex-col w-[338px] items-center gap-0">
          <img
            className="w-48 h-48 object-cover"
            alt="Rectangle"
            src="/figmaAssets/rectangle-1.png"
          />

          <div className="inline-flex flex-col items-center gap-[13px] -mt-1">
            <p className="w-fit mt-[-1.00px] [font-family:'Work_Sans',Helvetica] font-black text-white text-[28px] tracking-[-0.11px] leading-[normal] whitespace-nowrap">
              Uplift.ai
            </p>

            <p className="w-fit font-text-lg-medium font-[number:var(--text-lg-medium-font-weight)] text-sandow-graywhite text-[length:var(--text-lg-medium-font-size)] tracking-[var(--text-lg-medium-letter-spacing)] leading-[var(--text-lg-medium-line-height)] whitespace-nowrap [font-style:var(--text-lg-medium-font-style)]">
              Your personal AI fitness coach.
            </p>
          </div>
        </div>
      </div>

      {/* Home Indicator */}
      <div className="w-full h-[34px] flex items-end justify-center flex-shrink-0">
        <img
          className="mb-2 w-[134px] h-[5px] ml-px"
          alt="Home indicator"
          src="/figmaAssets/home-indicator.svg"
        />
      </div>
    </div>
  );
};
