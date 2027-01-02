"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { EffectCards } from "swiper/modules";

export default function Story() {
  const [activeIndex, setActiveIndex] = useState(0);
  const testimonial = [
    "/image_n4.webp",
    "/image_n1.webp",
    "/image_n3n.webp",
    "/image_n3.webp",
    "/image_n5.webp",
    "/image_n6.webp",
    "/image_n2.webp",
    "/image_n7.webp",
    "/image_n8.webp",
  ];

  const stories = [
    {
      description:
        "Street food dates, late night walks and dreamy talks brought two souls together.",
    },
    {
      description: "The eyes that sparkle brighter than the stars.",
    },
    {
      description:
        "No matter what life brings, they promised to always walk together.",
    },
    {
      description:
        "Ready to dance with each-other always, even in the fridge lights.",
    },
    {
      description:
        "Always celebrating each others smallest wins, appreciating eachother every moment.",
    },
    {
      description: "Understanding eachother even when no words are said.",
    },
    {
      description:
        "Cherishing everymoment, like its a new one everytime, even when the moment happens for 1000th of time.",
    },
    {
      description:
        "A love story, that started with late night dal tadka dinner.",
    },
    {
      description:
        "Making a promise to find each-other, every-time becoming soul mates in every life. That is #yarimazragasaga",
    },
  ];

  return (
    <div className="text-center">
      <h2 className="text-[#5A4D33] great-vibes-regular text-center md:text-4xl text-[38px] lg:text-[60px] leading-tight mt-2">
        Our Story
      </h2>
      <p className="text-[18px] md:text-2xl text-[#5A4D33] cormorant-upright-regular tracking-[2px] font-semibold">
        The Untold Beginning
      </p>

      <p className="mt-2 jacques-francois-regular text-[14px] md:text-[24px]  uppercase tracking-[4px]  text-[#5A4D33CC]  text-center">
        ✦ Swipe to flip ✦
      </p>

      <div className="mt-10 flex justify-center items-center overflow-visible px-4">
        <Swiper
          effect="cards"
          grabCursor={true}
          modules={[EffectCards]}
          className="mySwiper"
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          style={{
            width: "min(78vw, 360px)",
            height: "530px",
            overflow: "visible",
          }}
        >
          {testimonial.map((item, index) => (
            <SwiperSlide
              key={index}
              className="!rounded-[18px] !border-[3px] !border-[#d5a84c] !bg-[#fff7e8] !p-[5px]"
              style={{
                overflow: "hidden",
                boxShadow:
                  "0 0 0 2px #815018, 0 5px 14px rgba(0,0,0,0.22), inset 0 0 0 1px #fff0b0",
              }}
            >
              {/* Outer golden border */}
              <div className="flex h-full w-full flex-col overflow-hidden rounded-[12px] border-2 border-[#e8c66c] bg-[#F4EAD8]">
                {/* Image */}
                <div className="h-[320px] w-full shrink-0 overflow-hidden bg-[#5b100c]">
                  <img
                    src={item}
                    alt={`Wedding photo ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-center gap-4 w-full pt-8">
                  <span className="w-10 h-[1px] bg-[#A99F8A]" />

                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#62583E]" />
                    <span className="w-1 h-1 rounded-full bg-[#62583E]" />
                    <span className="w-2 h-2 rounded-full bg-[#62583E]" />
                  </div>

                  <span className="w-10 h-[1px] bg-[#A99F8A]" />
                </div>
                {/* Text inside the border */}
                <div className="flex flex-1 items-center justify-center px-3 text-center">
                  <p className="text-[14px] leading-[1.5] text-[#5A4D33] jacques-francois-regular">
                    {stories[index]?.description}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
