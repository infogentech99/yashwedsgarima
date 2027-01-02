"use client";

import { useEffect, useState } from "react";

export default function HeroSection({ sectionRef, progress, onMediaLoad }) {
  const boatTop = 86 - progress * 32;
  const boatScale = 1.04 - progress * 0.7;
  const [showSecondImage, setShowSecondImage] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setShowSecondImage(true), 1500);
    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[150svh] min-h-[1500px] w-full overflow-hidden sm:h-auto sm:min-h-0"
    >
      {/* Desktop Background Image */}
      <img
        src="/hero-river.webp"
        alt="Moonlit mountain valley and lotus river"
        onLoad={onMediaLoad}
        className={`hidden sm:block h-auto min-h-0 w-full object-fill transition-opacity duration-700 ${
          showSecondImage ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Mobile Background Image */}
      <img
        src="/mobile_hero-river.webp"
        alt="Moonlit mountain valley and lotus river"
        onLoad={onMediaLoad}
        className={`absolute inset-0 block sm:hidden h-[150svh] min-h-[1500px] w-full object-cover object-center transition-opacity duration-700 ${
          showSecondImage ? "opacity-0" : "opacity-100"
        }`}
      />
      {/* Desktop Second Image */}
      <img
        src="/hero-river2.webp"
        alt=""
        aria-hidden="true"
        onLoad={onMediaLoad}
        className={`hidden sm:block absolute inset-0 h-auto min-h-0 w-full object-fill transition-opacity duration-700 ${
          showSecondImage ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Mobile Second Image */}
      <img
        src="/mobile_hero-river2.webp"
        alt=""
        aria-hidden="true"
        onLoad={onMediaLoad}
        className={`block sm:hidden absolute inset-0 h-[150svh] min-h-[1500px] w-full object-cover object-center transition-opacity duration-700 ${
          showSecondImage ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        className="pointer-events-none absolute left-1/2 z-[3] w-[44%] -translate-y-[65svh] origin-[50%_84%] will-change-[transform,top] sm:w-[36%] sm:translate-y-0"
        style={{
          top: `${boatTop}%`,
          transform: `translate3d(-50%, -84%, 0) scale(${boatScale})`,
        }}
      >
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[75%] z-[1] h-[15%] w-[74%] -translate-x-1/2 rounded-full blur-[7px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 42%, rgba(2, 10, 30, 0.92) 0%, rgba(3, 18, 52, 0.68) 46%, rgba(4, 24, 64, 0.25) 72%, rgba(4, 24, 64, 0) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[81%] z-[1] h-[12%] w-[58%] -translate-x-1/2 rounded-full blur-[6px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, rgba(138, 96, 38, 0.32) 0%, rgba(18, 42, 86, 0.38) 52%, rgba(4, 20, 56, 0) 85%)",
          }}
        />
        <div
          aria-hidden="true"
          className="anim-wake-ripple absolute left-1/2 top-[79%] z-[2] h-[9%] w-[76%] rounded-full border-b-2 border-[rgba(198,224,255,0.36)] shadow-[0_4px_10px_rgba(178,212,255,0.2)] blur-[1.2px]"
        />
        <img
          src="/hero-boat.webp"
          alt="Lord Shiva and Goddess Parvati in a garlanded boat"
          onLoad={onMediaLoad}
          className="anim-boat-bob relative z-[3] block h-auto w-full select-none drop-shadow-[0_6px_12px_rgba(2,11,32,0.68)]"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] hidden h-[16%] sm:block"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(255, 252, 246, 0.72) 58%, #ffffff 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[16%] sm:hidden"
        style={{
          background:
            "linear-gradient(to bottom, rgba(3, 14, 38, 0) 0%, rgba(3, 14, 38, 0.62) 100%)",
        }}
      />
      <div
        className={`pointer-events-none absolute left-1/2 top-[3%] z-[4] w-30 -translate-x-1/2 transition-opacity duration-700 ${
          showSecondImage ? "opacity-100" : "opacity-0"
        }`}
      >
        <img
          src="/logo_c.png"
          alt="Wedding logo"
          onLoad={onMediaLoad}
          className="block h-auto w-full"
        />
      </div>
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-[8%] z-[4] px-4 text-center transition-opacity duration-700 ${
          showSecondImage ? "opacity-100" : "opacity-0"
        }`}
      >
        <p className="mt-3 text-[13px] md:text-[23px] font-semibold uppercase tracking-[0.1em] text-white montserrat">
          || श्री गणेशाय नमः ||
        </p>

        <p className="mt-3 text-[13px] md:text-[23px] font-semibold uppercase tracking-[0.1em] text-white montserrat">
          ॐ वक्रतुंड महाकाय,
          <br />
          सूर्यकोटि समप्रभ।
          <br />
          निर्विघ्नं कुरु मे देव,
          <br />
          सर्वकार्येषु सर्वदा॥
        </p>
        <p className="my-3 text-[18px] leading-[1.4] tracking-[0.03em] text-white cormorant-upright-regular ">
          Sharma Family Cordially Invites You To Wedding Ceremony Of
        </p>

        <img
          src="/yash_name.png"
          alt="Bride hand"
          onLoad={onMediaLoad}
          className="w-1/2 mx-auto"
        />

        <p className=" text-[16px] leading-[1.4] tracking-[0.03em] text-white cormorant-upright-regular ">
          S/o Shrimati Sangeeta Sharma And Late. Shri Mukesh Kumar Sharma
        </p>
        <p className=" text-[16px] leading-[1.4] tracking-[0.03em] text-white cormorant-upright-regular ">
          Grand S/o Late Shrimati Bhagirathi Sharma And Late Shri Laxmi Chand
          Sharma
        </p>
        <p className="mt-3 text-[20px] leading-[1.2] tracking-[0.03em] text-white cormorant-upright-regular ">
          With
        </p>
        <img
          src="/garima_name.png"
          alt="Bride hand"
          onLoad={onMediaLoad}
          className="w-1/2 mx-auto mt-2"
        />
        <p className="m-0 text-[16px] leading-[1.4] text-white cormorant-upright-regular ">
          D/o Shrimati Geeta Sharma And Shri Lalit Kumar Sharma
        </p>
        <p className="m-0 text-[16px] leading-[1.4] text-white cormorant-upright-regular ">
          Grand D/o-Late Shrimati Lata Sharma And Late. Shri Ramesh Chandra
          Sharma
        </p>

        <p className="m-0 text-[26px] leading-[1.5] text-white uppercase playfair-display mt-12">
          30th <br />
          January 2027
        </p>
      </div>
    </section>
  );
}
