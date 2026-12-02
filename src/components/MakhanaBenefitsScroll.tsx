"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  WheatOff,
  ShieldCheck,
  Check,
  X,
  Zap,
  Heart,
  Droplets,
  Leaf,
  Shield,
  Award,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const SLIDE_TABS = [
  { id: "makhana-showcase", label: "01 Pure Makhana" },
  { id: "makhana-benefits", label: "02 All Benefits" },
  { id: "five-sutta", label: "03 5-Sutta Jumbo" },
];

export default function MakhanaBenefitsScroll() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const slideStageRef = useRef<HTMLDivElement>(null);
  const rotatingMakhanaRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDE_TABS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isPaused]);

  // GSAP animations for the active slide
  useEffect(() => {
    const stage = slideStageRef.current;
    if (!stage) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage.querySelectorAll(".gsap-slide-pop"),
        { y: 22, scale: 0.9, autoAlpha: 0 },
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "back.out(1.4)",
          clearProps: "transform",
        }
      );

      gsap.fromTo(
        stage.querySelectorAll(".gsap-slide-text"),
        { x: 20, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.45,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform",
        }
      );

      // Slide 1: Smooth floating & gentle tilt on makhana pieces
      if (activeSlide === 0) {
        gsap.to(stage.querySelectorAll(".gsap-float-slow"), {
          y: -10,
          rotation: 4,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.35,
        });
      }

      // Slide 2: Continuous 360° rotation on center makhana
      if (activeSlide === 1 && rotatingMakhanaRef.current) {
        gsap.to(rotatingMakhanaRef.current, {
          rotation: 360,
          duration: 14,
          repeat: -1,
          ease: "none",
          transformOrigin: "50% 50%",
        });
      }

      // Slide 3: Smooth floating on 5-Sutta makhana cluster
      if (activeSlide === 2) {
        gsap.to(stage.querySelectorAll(".gsap-float-five"), {
          y: -8,
          scale: 1.03,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, stage);

    return () => ctx.revert();
  }, [activeSlide]);

  const goPrev = () => setActiveSlide((prev) => (prev - 1 + SLIDE_TABS.length) % SLIDE_TABS.length);
  const goNext = () => setActiveSlide((prev) => (prev + 1) % SLIDE_TABS.length);

  return (
    <section
      id="why-makhana"
      aria-label="Why Pop Culture Makhana Benefits"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#FCF5EB] via-[#FFF8EE] to-[#FFE8C8] py-6 sm:py-14"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        if (touchStartX === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
        if (Math.abs(dx) > 40) {
          if (dx < 0) goNext();
          else goPrev();
        }
        setTouchStartX(null);
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-10">
        {/* Heading + 3 Slide Tabs */}
        <div className="flex flex-col items-center text-center mb-3 sm:mb-8">
          <h2 className="font-display text-2xl sm:text-5xl font-black uppercase tracking-tight text-[#25100E]">
            WHY <span className="text-[#D73B3A]">POP CULTURE</span> MAKHANA?
          </h2>

          <div className="mt-2.5 sm:mt-4 inline-flex flex-wrap items-center justify-center gap-1 sm:gap-2 p-1 sm:p-1.5 rounded-full bg-white/80 border border-[#522C28]/15 shadow-xs">
            {SLIDE_TABS.map((tab, idx) => {
              const isActive = idx === activeSlide;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-black uppercase tracking-wide transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#25100E] text-[#FFCD3C] shadow-sm"
                      : "text-[#522C28]/75 hover:text-[#25100E] hover:bg-[#FFF8EE]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Seamless Single-Section Slide Stage (No Separate White Box) */}
        <div
          ref={slideStageRef}
          className="py-1 sm:py-4 min-h-[340px] sm:min-h-[410px] flex items-center"
        >
          {/* SLIDE 1: Makhana Images Showcase with Smooth Float */}
          {activeSlide === 0 && (
            <div className="w-full flex flex-col md:flex-row items-center justify-center gap-3 sm:gap-10 lg:gap-14">
              <div className="relative w-[185px] sm:w-[350px] md:w-[390px] aspect-square shrink-0 flex items-center justify-center">
                <div className="absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(255,213,158,0.55)_0%,rgba(255,231,196,0.2)_60%,transparent_80%)]" />
                <img
                  src="/scroll/asset/09_large_single_makhana.png"
                  alt="Pure Slow-Roasted Makhana Puff"
                  className="gsap-slide-pop gsap-float-slow relative z-10 w-[56%] aspect-square object-contain drop-shadow-[0_16px_26px_rgba(82,44,40,0.26)]"
                />
                <img
                  src="/scroll/asset/02_three_makhana_cluster.png"
                  alt="Roasted Makhana Cluster"
                  className="gsap-slide-pop gsap-float-slow absolute top-1 left-2 w-[30%] aspect-square object-contain drop-shadow-[0_10px_14px_rgba(82,44,40,0.2)]"
                />
                <img
                  src="/scroll/asset/08_makhana_leaf_cluster.png"
                  alt="Lotus Leaf & Makhana"
                  className="gsap-slide-pop gsap-float-slow absolute bottom-1 right-2 w-[32%] aspect-square object-contain drop-shadow-[0_10px_14px_rgba(82,44,40,0.2)]"
                />
              </div>

              <div className="w-full md:flex-1 flex flex-col items-center md:items-start text-center md:text-left">
                <h3 className="gsap-slide-text font-display uppercase tracking-tight leading-[1.05] text-2xl sm:text-4xl lg:text-[44px] text-[#25100E]">
                  PURE SLOW-ROASTED <span className="text-[#D73B3A]">MAKHANA.</span>
                </h3>
                <p className="gsap-slide-text mt-3 text-xs sm:text-sm md:text-base text-[#522C28]/85 font-medium max-w-xl leading-relaxed">
                  Popped from natural water lily seeds and slow-roasted in small batches for an airy, melt-in-mouth crunch — never deep-fried, never weighed down by palm oil.
                </p>
                <div className="gsap-slide-text mt-5 flex flex-wrap items-center justify-center md:justify-start gap-2">
                  {[
                    { icon: <WheatOff className="w-3.5 h-3.5 text-[#3CA837]" />, label: "100% Gluten-Free" },
                    { icon: <Heart className="w-3.5 h-3.5 text-[#D73B3A]" />, label: "Zero Palm Oil" },
                    { icon: <ShieldCheck className="w-3.5 h-3.5 text-[#E88938]" />, label: "Never Deep-Fried" },
                  ].map((chip) => (
                    <span
                      key={chip.label}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/85 border border-[#522C28]/15 text-[#25100E] text-[11px] sm:text-xs font-extrabold uppercase tracking-wide shadow-2xs"
                    >
                      {chip.icon}
                      {chip.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 2: Rotating Makhana + All Benefits */}
          {activeSlide === 1 && (
            <div className="w-full flex flex-col md:flex-row items-center justify-center gap-3 sm:gap-10 lg:gap-14">
              <div className="relative w-[170px] sm:w-[330px] md:w-[370px] aspect-square shrink-0 flex items-center justify-center">
                <div className="absolute inset-3 sm:inset-4 rounded-full border-2 border-dashed border-[#FAC537]" />
                <div className="absolute inset-7 sm:inset-9 rounded-full bg-[radial-gradient(circle,rgba(255,213,158,0.55)_0%,rgba(255,231,196,0.2)_65%,transparent_80%)]" />
                <img
                  ref={rotatingMakhanaRef}
                  src="/scroll/asset/09_large_single_makhana.png"
                  alt="Rotating Makhana Puff"
                  className="gsap-slide-pop relative z-10 w-[56%] aspect-square object-contain drop-shadow-[0_14px_20px_rgba(82,44,40,0.24)]"
                />
                <span className="gsap-slide-pop absolute top-0.5 left-1 sm:top-2 sm:left-4 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#FFF8EE] border-2 border-[#3CA837] text-[#236B20] text-[8.5px] sm:text-xs font-black uppercase shadow-xs">
                  0mg Chol
                </span>
                <span className="gsap-slide-pop absolute top-2 right-0 sm:top-4 sm:right-2 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#FFF8EE] border-2 border-[#D73B3A] text-[#B82928] text-[8.5px] sm:text-xs font-black uppercase shadow-xs">
                  Low Calorie
                </span>
                <span className="gsap-slide-pop absolute bottom-2 left-0 sm:bottom-4 sm:left-2 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#FFF8EE] border-2 border-[#7B1FA2] text-[#6A1B9A] text-[8.5px] sm:text-xs font-black uppercase shadow-xs">
                  Antioxidants
                </span>
                <span className="gsap-slide-pop absolute bottom-0.5 right-1 sm:bottom-2 sm:right-4 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#FFF8EE] border-2 border-[#E88938] text-[#9A4A0B] text-[8.5px] sm:text-xs font-black uppercase shadow-xs">
                  K &amp; Mg Rich
                </span>
              </div>

              <div className="w-full md:flex-1 flex flex-col items-center md:items-start text-center md:text-left">
                <h3 className="gsap-slide-text font-display uppercase tracking-tight leading-[1.05] text-xl sm:text-4xl lg:text-[42px] text-[#25100E]">
                  LIGHT ON STOMACH. <span className="text-[#D73B3A]">BIG ON NUTRITION.</span>
                </h3>

                <div className="gsap-slide-text mt-2.5 sm:mt-4 grid grid-cols-2 gap-1.5 sm:gap-2.5 w-full max-w-xl text-left">
                  {[
                    { icon: <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D73B3A]" />, title: "Heart-Friendly", desc: "0mg cholesterol & zero trans fats" },
                    { icon: <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E88938]" />, title: "Rich in Minerals", desc: "Potassium & Magnesium rich" },
                    { icon: <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7B1FA2]" />, title: "Antioxidants", desc: "Flavonoids & cellular glow" },
                    { icon: <Leaf className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#3CA837]" />, title: "Easy Digestion", desc: "Airy & guilt-free snacking" },
                  ].map((b) => (
                    <div
                      key={b.title}
                      className="flex items-start gap-1.5 sm:gap-2.5 p-2 sm:p-2.5 rounded-xl sm:rounded-2xl bg-white/75 border border-[#522C28]/12"
                    >
                      <div className="mt-0.5 shrink-0">{b.icon}</div>
                      <div className="min-w-0">
                        <p className="text-[10px] sm:text-xs font-black uppercase text-[#25100E] leading-tight">{b.title}</p>
                        <p className="text-[9.5px] sm:text-[11px] font-medium text-[#522C28]/75 leading-tight mt-0.5">{b.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 3: 5-Sutta Jumbo Makhana */}
          {activeSlide === 2 && (
            <div className="w-full flex flex-col md:flex-row items-center justify-center gap-3 sm:gap-10 lg:gap-14">
              <div className="relative w-[190px] sm:w-[330px] md:w-[370px] aspect-[360/270] shrink-0 flex items-center justify-center">
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-[radial-gradient(circle,rgba(250,197,55,0.38)_0%,rgba(255,213,158,0.18)_60%,transparent_80%)]" />
                <img
                  src="/scroll/asset/08_makhana_leaf_cluster.png"
                  alt="5-Sutta Jumbo Makhana Grade"
                  className="gsap-slide-pop gsap-float-five relative z-10 w-[56%] aspect-square object-contain drop-shadow-[0_14px_20px_rgba(82,44,40,0.22)]"
                />
                <div className="gsap-slide-pop absolute top-2 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#25100E] text-[#FAC537] text-[10px] sm:text-xs font-black uppercase tracking-wider shadow-md">
                  <Award className="w-3.5 h-3.5" />
                  <span>5-Sutta Jumbo Grade</span>
                </div>
                <div className="gsap-slide-pop absolute bottom-1 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-[#D73B3A] text-[#25100E] text-[10px] sm:text-xs font-black uppercase tracking-wider whitespace-nowrap shadow-sm">
                  <MapPin className="w-3.5 h-3.5 text-[#D73B3A]" />
                  <span>Hand-Sorted in Khagaria, Bihar</span>
                </div>
              </div>

              <div className="w-full md:flex-1 flex flex-col items-center md:items-start text-center md:text-left">
                <h3 className="gsap-slide-text font-display uppercase tracking-tight leading-[1.05] text-2xl sm:text-4xl lg:text-[42px] text-[#25100E]">
                  ONLY <span className="text-[#D73B3A]">5-SUTTA JUMBO</span> SEEDS.
                </h3>
                <p className="gsap-slide-text mt-3 text-xs sm:text-sm md:text-base text-[#522C28]/85 font-medium max-w-xl leading-relaxed">
                  Directly sourced from the historic wetlands of Khagaria, Bihar. We pick only the largest, airiest 5-sutta jumbo pops — never small or hard filler seeds — then roast and nitrogen-flush every pouch for lasting crunch.
                </p>

                <div className="gsap-slide-text mt-4 grid grid-cols-2 gap-2.5 w-full max-w-xl text-left">
                  <div className="rounded-2xl border border-[#3CA837]/30 bg-white/75 p-3">
                    <p className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-[#236B20] mb-1">
                      What Makes 5-Sutta Special
                    </p>
                    <ul className="space-y-1 text-[11px] sm:text-xs font-bold text-[#522C28]">
                      <li className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#3CA837] shrink-0 stroke-[3]" />
                        <span>Extra-Large Airy Puffs</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#3CA837] shrink-0 stroke-[3]" />
                        <span>360° Even Spice Coating</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#3CA837] shrink-0 stroke-[3]" />
                        <span>Nitrogen-Flushed Freshness</span>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[#D73B3A]/25 bg-white/75 p-3">
                    <p className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-[#D73B3A] mb-1">
                      Zero Compromises
                    </p>
                    <ul className="space-y-1 text-[11px] sm:text-xs font-bold text-[#522C28]">
                      <li className="flex items-center gap-1.5">
                        <X className="w-3.5 h-3.5 text-[#D73B3A] shrink-0 stroke-[3]" />
                        <span>Zero Filler Seeds</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <X className="w-3.5 h-3.5 text-[#D73B3A] shrink-0 stroke-[3]" />
                        <span>Zero Sticky Clumps</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <X className="w-3.5 h-3.5 text-[#D73B3A] shrink-0 stroke-[3]" />
                        <span>Zero Artificial Colors</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Prev / Next Controls + Dots */}
        <div className="mt-4 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="w-9 h-9 rounded-full bg-white border border-[#522C28]/20 text-[#25100E] hover:bg-[#25100E] hover:text-[#FFCD3C] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
          </button>

          <div className="flex items-center gap-2">
            {SLIDE_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Go to ${tab.label}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === activeSlide ? "w-7 bg-[#D73B3A]" : "w-2.5 bg-[#522C28]/25 hover:bg-[#522C28]/45"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="w-9 h-9 rounded-full bg-white border border-[#522C28]/20 text-[#25100E] hover:bg-[#25100E] hover:text-[#FFCD3C] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </section>
  );
}
