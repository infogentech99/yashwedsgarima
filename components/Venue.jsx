import RSVPForm from "./RSVPForm";
export default function Venue() {
  return (
    <section
      id="weather"
      className="w-full pt-16 md:px-10 flex flex-col items-center bg-[#FDEFD6]"
    >
      <div className="w-full text-center">
        {/* Weather Heading */}
        <h2 className="great-vibes-regular m-0 mb-[clamp(6px,1vw,12px)] text-3xl font-medium tracking-[0.16em] text-[#544026] sm:tracking-[0.18em]">
          Venue Details
        </h2>
        <p className="cormorant-upright-regular m-0 text-[15px] px-3  text-[#6f593b]">
          Surya Villas Palace, NH 21, Nagla Gopal Rural, Rajasthan 321001
        </p>

        <h3 className="font-playfair mt-3 text-[clamp(13.5px,1.5vw,23px)] font-semibold text-[#4f3b21]">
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
        <img src="/venue.webp" alt="image" className="h-full mt-20" />


        <RSVPForm/>

        <h2 className="great-vibes-regular m-0 mb-[clamp(6px,1vw,12px)] text-2xl font-medium tracking-[0.16em] text-[#544026] sm:tracking-[0.18em] mt-18">
          Follow Our Wedding Journey
        </h2>
        <p className="cormorant-upright-regular m-0 text-[15px] px-3  text-[#6f593b]">
          Join us on Instagram for behind-the-scenes moments, wedding updates,
          and beautiful memories.
        </p>

        <img
          src="/insta_handle.png"
          alt="image"
          className="w-2/3 mx-auto mt-4"
        />
        <div className="flex flex-col items-center justify-center mt-2">
          <a
            href="https://www.instagram.com/yarimazragasaga?dmpr=MW5hc2UxMDl2YjQwNA=="
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 w-50 rounded-full border border-[#A84138] bg-[#A84138] px-2 py-2 lg:px-16 lg:py-2.5 md:px-16 md:py-2.5 text-[12px] md:text-[17px] text-center jacques-francois-regular tracking-widest text-white transition-all duration-300 hover:bg-[#473c26] hover:text-white md:w-auto md:text-4xl lg:text-[20px]"
          >
            Follow Us on Instagram →
          </a>
        </div>
        <p className="cormorant-upright-regular text-[15px] md:text-[20px] text-[#775A19] max-w-md mx-auto mt-6">
          Don’t forget to tag us in your favorite moments!
        </p>
        <p className="cormorant-upright-regular text-[15px] md:text-[20px] text-[#775A19] max-w-md mx-auto">
          #yarimazragasaga{" "}
        </p>
        <img src="/couple_bottom.webp" alt="image" className="h-full mt-10" />
      </div>

      <div className="flex flex-col justify-center items-center my-7">
        <a
          href="https://invitearc.com/"
          target="_blank"
          rel="noopener noreferrer"
          className=" flex items-center"
        >
          {" "}
          <img src="/invite.png" alt="Wedding Logo" className="md:w-17 w-15" />
        </a>

        <a
          href="https://www.instagram.com/theinvitearc/"
          target="_blank"
          rel="noopener noreferrer"
          className=" flex items-center gap-2 font-serif text-[14px] md:text-[16px] text-[#5A4D33] mt-2"
        >
          <img
            src="/instagram.png"
            alt="Instagram"
            className="object-contain h-3 w-4"
          />

          <span>Follow us on Instagram</span>
        </a>
      </div>
    </section>
  );
}
