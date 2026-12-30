export default function AllLove({
  loveProgress = 0,
  coupleProgress = 0,
  onMediaLoad,
}) {
  const loveTextShift = (1 - loveProgress) * 28;
  const coupleShift = (1 - coupleProgress) * 42;
  const coupleScale = 0.94 + coupleProgress * 0.06;

  return (
    <section className="relative z-[5] min-h-[500px] w-full overflow-hidden  sm:min-h-[720px] mt-20">
      <div className="pointer-events-none absolute inset-0 z-[4]">
        <div
          className="absolute left-1/2 top-[.5%] w-[min(740px,90vw)] text-center will-change-[transform,opacity] sm:top-[9.5%]"
          style={{
            opacity: loveProgress,
            transform: `translate3d(-50%, ${loveTextShift}px, 0)`,
          }}
        >
          <h2 className="great-vibes-regular m-0 mb-[clamp(6px,1vw,12px)] text-3xl font-medium tracking-[0.16em] text-[#544026] sm:tracking-[0.18em]">
            With All Our Love
          </h2>
          <p className="cormorant-upright-regular m-0 text-[15px]  text-[#6f593b]">
            Thank you for sharing in our joy and making our celebration
            unforgettable.
            <br className="hidden sm:inline" /> Your love, blessings and
            presence will always be treasured.
          </p>
        </div>

        <div
          className="absolute left-1/2 top-[32%] w-[clamp(195px,48vw,540px)] will-change-[transform,opacity] sm:top-[19.5%] sm:w-[clamp(220px,36vw,540px)]"
          style={{
            opacity: coupleProgress,
            transform: `translate3d(-50%, ${coupleShift}px, 0) scale(${coupleScale})`,
          }}
        >
          <img
            src="/couple-clouds.webp"
            alt="Lord Shiva and Goddess Parvati seated on clouds"
            onLoad={onMediaLoad}
            className="anim-divine-float block h-auto w-full select-none"
          />
        </div>
      </div>
    </section>
  );
}
