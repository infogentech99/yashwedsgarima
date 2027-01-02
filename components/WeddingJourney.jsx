"use client";

const JOURNEY_EVENTS = [
  {
    title: "28th January 2027",
    meta: (
      <>
        Welcome Lunch and <br />
        Mehendi: 1 pm onwards
      </>
    ),
    meta2: <>Tilak Samaroh:<br/> 7 pm onwards</>,
    side: "left",
    top: "4%",
    threshold: 0.12,
  },
  {
    title: "29th January 2027",
    meta: <>Haldi Rangon ki:<br/> 10 am onwards <br/>followed by Lunch</>,
    meta2: <>Sagai and Sangeet Bella: <br/>7 pm onwards</>,
    side: "right",
    top: "25%",
    threshold: 0.28,
  },
  {
    title: "30th January 2027",
    meta: <>Bhaat Nanihaal ka:<br/> 11 am onwards <br/>followed by lunch</>,
    meta2: <>Sehra Bandi Shubh Ashish:<br/> 4pm onwards</>,
    meta3: <>Baraat Prasthan- <br/>8pm onwards</>,
    meta4: <>Pheras- Janmon ke Vaade: <br/>12:30 am onwards</>,
    side: "left",
    top: "46%",
    threshold: 0.44,
  },
];

function smoothStep(value, min, max) {
  const t = Math.min(1, Math.max(0, (value - min) / (max - min)));
  return t * t * (3 - 2 * t);
}

export default function WeddingJourney({
  sectionRef,
  loveProgress,
  coupleProgress,
  timelineProgress,
  onMediaLoad,
}) {
  const headerProgress = smoothStep(timelineProgress, 0, 0.25);
  const locationProgress = smoothStep(timelineProgress, 0.72, 1.0);

  return (
    <section
      ref={sectionRef}
      className="relative z-[5] min-h-[800px] w-full overflow-x-clip overflow-y-visible"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-[18vh]"
        style={{
          background:
            "linear-gradient(to bottom, #fffaf1 0%, rgba(255, 250, 241, 0.72) 45%, rgba(255, 250, 241, 0) 100%)",
        }}
      />

      <div className="pointer-events-none absolute inset-0 z-[4]">
        <div
          className="absolute left-1/2 mt-30 w-[min(460px,88vw)] text-center will-change-[transform,opacity]"
          style={{
            opacity: headerProgress,
            transform: `translate3d(-50%, ${(1 - headerProgress) * 24}px, 0)`,
          }}
        >
          <h2 className="great-vibes-regular m-0 text-4xl text-[#553c1b]">
            Our Wedding Journey
          </h2>
        </div>

        <div className="absolute left-1/2 mt-50 h-[67.5%] w-[min(640px,92vw)] -translate-x-1/2 sm:top-[61.5%] sm:h-[22.5%] ">
          <div
            className="absolute bottom-[14%] left-1/2 top-0 w-[1.5px] origin-top"
            style={{
              transform: `translateX(-50%) scaleY(${timelineProgress})`,
              background:
                "linear-gradient(to bottom, rgba(92, 68, 36, 0.2) 0%, rgba(92, 68, 36, 0.72) 15%, rgba(92, 68, 36, 0.72) 85%, rgba(92, 68, 36, 0.2) 100%)",
            }}
          />

          <img
            src="/crescent-moon.webp"
            alt=""
            aria-hidden="true"
            onLoad={onMediaLoad}
            className="anim-moon-glow pointer-events-none absolute left-1/2 z-[2] h-auto w-[clamp(30px,5vw,72px)] select-none"
            style={{
              top: `${12 + timelineProgress * 52}%`,
              opacity: smoothStep(timelineProgress, 0.06, 0.28),
            }}
          />

          {JOURNEY_EVENTS.map((ev) => {
            const evProgress = smoothStep(
              timelineProgress,
              ev.threshold,
              Math.min(1, ev.threshold + 0.28),
            );
            const shiftX =
              (ev.side === "left" ? -1 : 1) * (1 - evProgress) * 28;

            return (
              <div
                key={ev.title}
                className={`absolute w-[42%] will-change-[transform,opacity] sm:w-[40%] ${
                  ev.side === "left"
                    ? "right-[54%] sm:right-[55%]"
                    : "left-[58%] text-left sm:left-[55%]"
                }`}
                style={{
                  top: ev.top,
                  opacity: evProgress,
                  transform: `translate3d(${shiftX}px, 0, 0)`,
                }}
              >
                <h3 className="font-playfair m-0 mb-0.5 text-[17px] font-semibold text-[#4f3b21]">
                  {ev.title}
                </h3>
                <ul className="m-0 list-none space-y-1 p-0">
                  {[ev.meta, ev.meta2, ev.meta3, ev.meta4].map(
                    (item, index) =>
                      item && (
                        <li
                          key={index}
                          className="list-inside list-disc font-montserrat text-[clamp(10.5px,0.95vw,14px)] leading-tight text-[#705a3c]"
                        >
                          {item}
                        </li>
                      ),
                  )}
                </ul>
              </div>
            );
          })}
        </div>

        <div
          className="absolute left-1/2 top-[84%] w-[min(260px,80vw)] text-center will-change-[transform,opacity] sm:top-[88%]"
          style={{
            opacity: locationProgress,
            transform: `translate3d(-50%, ${(1 - locationProgress) * 18}px, 0)`,
          }}
        >
          <h3 className="font-playfair m-0 mb-0.5 text-[clamp(13.5px,1.5vw,23px)] font-semibold text-[#4f3b21]">
            Location
          </h3>
          <a
            href="https://maps.app.goo.gl/UTphGCX9sULxtWcS6"
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto font-playfair m-0 mb-0.5 text-[11px] text-[#4f3b21] cursor-pointer hover:underline"
          >
            View location
          </a>
        </div>
      </div>
    </section>
  );
}
