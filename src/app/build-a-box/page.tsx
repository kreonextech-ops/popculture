"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Sparkles,
  Plus,
  Minus,
  Check,
  X,
  ArrowRight,
  Flame,
  Award,
  Truck,
  RotateCcw,
  Zap,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import InfiniteAssetMarquee from "@/components/InfiniteAssetMarquee";
import { useCart } from "@/components/CartContext";

type BoxSize = 4 | 6 | 12;

interface FlavourOption {
  id: string;
  name: string;
  tagline: string;
  emoji: string;
  image: string;
  themeColor: string;
  accentBg: string;
  badge: string;
  price: number;
  weight: string;
  notes: string[];
}

const FLAVOURS: FlavourOption[] = [
  {
    id: "peri-peri",
    name: "Peri Peri Punch",
    tagline: "Fiery, Tangy & Irresistibly Bold",
    emoji: "🌶️",
    image: "/packets/peri-peri.png",
    themeColor: "#E53925",
    accentBg: "#ED0006",
    badge: "🔥 HOT & SPICY",
    price: 149,
    weight: "55g Pouch",
    notes: ["African Bird's Eye Chili", "Slow-Roasted Lotus Seeds", "Zero Palm Oil"],
  },
  {
    id: "cheddar-cheese",
    name: "Cheddar Cheese Melt",
    tagline: "Velvety, Savoury & Golden Crunch",
    emoji: "🧀",
    image: "/packets/cheddar-cheese.png",
    themeColor: "#F79E1B",
    accentBg: "#FAC537",
    badge: "🧀 VELVET MELT",
    price: 149,
    weight: "55g Pouch",
    notes: ["Real Aged Cheddar Powder", "Melt-in-Mouth Texture", "High Protein"],
  },
  {
    id: "cream-and-onion",
    name: "Cream & Onion",
    tagline: "Smooth, Tangy & Irresistibly Creamy",
    emoji: "🧅",
    image: "/packets/cream-n-onion.png",
    themeColor: "#8B1E3F",
    accentBg: "#9E1B42",
    badge: "🧅 SOUR CREAM CRUNCH",
    price: 149,
    weight: "55g Pouch",
    notes: ["Sour Cream, Onion & Parsley", "14.2g Dietary Fibre", "100% Roasted"],
  },
  {
    id: "pink-salt",
    name: "Himalayan Pink Salt",
    tagline: "Crisp, Mineral-Rich & Pure",
    emoji: "🌸",
    image: "/packets/himalayan-salt.png",
    themeColor: "#E1366C",
    accentBg: "#F472B6",
    badge: "🌸 CLEAN CRUNCH",
    price: 149,
    weight: "55g Pouch",
    notes: ["84 Trace Minerals", "Pure Light Roast", "Gluten-Free"],
  },
  {
    id: "raw-makhana",
    name: "100% Raw Foxnuts (250g Jumbo)",
    tagline: "Handpicked Premium 5-Suta Jumbo Seeds",
    emoji: "🍃",
    image: "/packets/raw-makhana-pouch.png",
    themeColor: "#2D6A4F",
    accentBg: "#52B788",
    badge: "🍃 250G JUMBO • ₹449",
    price: 449,
    weight: "250g Jumbo Pouch",
    notes: ["Jumbo 5-Suta Grade (250g)", "Naturally Sun-Dried", "250g Pack • ₹449"],
  },
];

const MIN_BAG_PACKS = 4;

export default function BuildABoxPage() {
  // Array of flavour IDs representing pouches added by the customer (starts empty)
  const [slots, setSlots] = useState<string[]>([]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const { addItem } = useCart();

  // Add flavour dynamically (no upper cap)
  const handleAddFlavour = (flavourId: string) => {
    setSlots((prev) => [...prev, flavourId]);
  };

  // Remove one instance of flavour
  const handleRemoveFlavour = (flavourId: string) => {
    setSlots((prev) => {
      const idx = prev.lastIndexOf(flavourId);
      if (idx === -1) return prev;
      const copy = [...prev];
      copy.splice(idx, 1);
      return copy;
    });
  };

  // Remove specific slot by index
  const handleRemoveSlotIndex = (index: number) => {
    setSlots((prev) => {
      const copy = [...prev];
      copy.splice(index, 1);
      return copy;
    });
  };

  // Clear all
  const handleResetBag = () => {
    setSlots([]);
  };

  // Flavour counts
  const counts = useMemo(() => {
    const c: Record<string, number> = {
      "peri-peri": 0,
      "cheddar-cheese": 0,
      "cream-and-onion": 0,
      "pink-salt": 0,
      "raw-makhana": 0,
    };
    slots.forEach((id) => {
      if (c[id] !== undefined) c[id]++;
    });
    return c;
  }, [slots]);

  // Dynamic "Bag Persona"
  const bagPersona = useMemo(() => {
    if (slots.length === 0) {
      return {
        title: "✨ Clean Slate",
        desc: "Tap your favourite snacks below to fill your custom snack bag (minimum 4 packs)!",
        accent: "#522C28",
      };
    }
    const maxFlavour = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    const maxCount = maxFlavour[1];
    const topId = maxFlavour[0];

    if (maxCount >= slots.length * 0.75) {
      if (topId === "peri-peri")
        return {
          title: "🔥 The Firebreather Bag",
          desc: "Full-throttle heat! Zero hesitation, pure spicy crunch.",
          accent: "#E53925",
        };
      if (topId === "cheddar-cheese")
        return {
          title: "🧀 The Velvet Melter Bag",
          desc: "Ultimate comfort snacking. Rich, golden, and deeply satisfying.",
          accent: "#F79E1B",
        };
      if (topId === "cream-and-onion")
        return {
          title: "🧅 The Creamy Crunch Bag",
          desc: "Smooth sour cream, white onion, and garden parsley in every bite.",
          accent: "#8B1E3F",
        };
      if (topId === "pink-salt")
        return {
          title: "🌸 The Zen Purist Bag",
          desc: "Clean, mineral-rich crunch for mindful days.",
          accent: "#E1366C",
        };
      return {
        title: "🍃 The Chef’s Harvest Bag",
        desc: "100% pure raw lotus seeds ready for custom roasts & healthy cooking.",
        accent: "#2D6A4F",
      };
    }

    if (counts["peri-peri"] > 0 && counts["cheddar-cheese"] > 0 && counts["pink-salt"] === 0 && counts["raw-makhana"] === 0) {
      return {
        title: "⚡ Spicy Cheddar Fusion",
        desc: "The ultimate movie night combo: spicy kick paired with velvety melt.",
        accent: "#ED0006",
      };
    }

    return {
      title: "🌈 The Crunch Explorer",
      desc: "A beautifully curated balance of fiery, savory, crisp, and pure textures.",
      accent: "#FFCD3C",
    };
  }, [counts, slots.length]);

  // Dynamic total bag price: raw makhana = ₹449, roasted flavours = ₹149
  const totalBoxPrice = useMemo(() => {
    let sum = 0;
    slots.forEach((id) => {
      const flv = FLAVOURS.find((f) => f.id === id);
      sum += flv ? flv.price : 149;
    });
    return sum;
  }, [slots]);

  const isBagReady = slots.length >= MIN_BAG_PACKS;

  // Add custom bag to cart
  const handleAddBoxToCart = () => {
    if (!isBagReady) {
      setToastMsg(`Please add at least ${MIN_BAG_PACKS} packs (${MIN_BAG_PACKS - slots.length} more needed).`);
      setTimeout(() => setToastMsg(null), 3000);
      return;
    }

    // Build human-readable breakdown
    const parts = Object.entries(counts)
      .filter(([_, count]) => count > 0)
      .map(([id, count]) => {
        const item = FLAVOURS.find((f) => f.id === id);
        return `${count}× ${item?.name || id} (${item?.weight || "55g"})`;
      })
      .join(", ");

    const customItem = {
      variantId: 900000 + slots.length * 100 + Math.floor(Math.random() * 90),
      slug: `custom-bag-${slots.length}`,
      name: `CUSTOM ${slots.length}-PACK BAG`,
      variantLabel: parts,
      price: totalBoxPrice,
      originalPrice: totalBoxPrice,
      image: FLAVOURS.find((f) => f.id === slots[0])?.image || "/packets/peri-peri.png",
    };

    addItem(customItem, 1, true);
    setToastMsg(`Custom ${slots.length}-Pack Bag (₹${totalBoxPrice}) added to your cart! 🎁`);
    setTimeout(() => setToastMsg(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FFF8EE] text-[#522C28] font-sans antialiased selection:bg-[#D73B3A] selection:text-white">
      <Navbar />

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 right-4 sm:right-8 z-50 bg-[#25100E] text-[#FFF8EE] px-5 py-3 rounded-2xl shadow-2xl border border-[#FFCD3C]/40 flex items-center gap-3 animate-fade-in text-xs sm:text-sm font-bold">
          <Sparkles className="w-4 h-4 text-[#FFCD3C] shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* =========================================================================
          BUILD A BAG HERO SECTION (With Responsive Desktop & Mobile Artwork Stage)
          ========================================================================= */}
      <section className="relative overflow-hidden pt-28 sm:pt-36 pb-12 sm:pb-16 border-b-2 border-[#25100E]">
        {/* Background Image Layer (Responsive Desktop & Mobile Dunes) */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none overflow-hidden">
          <picture className="w-full h-full block">
            <source media="(max-width: 768px)" srcSet="/box/box-hero-mobile-bg.png" />
            <img
              src="/box/box-hero-bg.png"
              alt="Build Your Own Bag Background"
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover object-bottom"
            />
          </picture>
          {/* Legibility Scrim Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFF8EE]/90 via-[#FFF8EE]/60 to-[#FFF8EE]/95" />
        </div>

        {/* Hero Content Stage */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Hero Column: Copy & Value Propositions */}
            <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E53925]/10 border border-[#E53925]/20 text-[#E53925] text-xs font-black uppercase tracking-widest mb-4 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#FFCD3C] fill-[#FFCD3C]" />
                <span>POP CULTURE CUSTOM BAG</span>
              </div>

              <h1 className="flex flex-col text-balance">
                <span className="font-sans font-extrabold text-sm sm:text-lg md:text-xl uppercase tracking-[0.15em] text-[#522C28]/85 mb-1.5 sm:mb-2">
                  SNACK SMART · SNACK COOL
                </span>
                <span className="font-display font-black text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-[#25100E] leading-[1.03]">
                  BUILD YOUR <span className="text-[#D73B3A]">OWN BAG</span>
                </span>
              </h1>

              <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-[#522C28]/85 font-medium max-w-xl leading-relaxed text-balance">
                Mix and match your favourite slow-roasted flavours. Pack 4, 6, or 12 pouches into your custom crunch bag—with free delivery on orders ₹699+.
              </p>

              {/* 3 Key Brand Pillars */}
              <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-bold text-[#25100E]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 border border-[#522C28]/15 shadow-xs">
                  <Check className="w-3.5 h-3.5 text-[#3CA837]" />
                  <span>100% Slow-Roasted</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 border border-[#522C28]/15 shadow-xs">
                  <Check className="w-3.5 h-3.5 text-[#3CA837]" />
                  <span>Zero Palm Oil</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 border border-[#522C28]/15 shadow-xs">
                  <Truck className="w-3.5 h-3.5 text-[#D73B3A]" />
                  <span>Free Express Shipping</span>
                </span>
              </div>

              {/* Quick Jump CTA */}
              <div className="mt-7 flex items-center gap-3">
                <a
                  href="#bag-builder-steps"
                  className="px-6 py-3 rounded-full bg-[#D73B3A] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-md hover:bg-[#c9302f] hover:shadow-lg transition-all inline-flex items-center gap-2 group cursor-pointer"
                >
                  <span>Start Packing Your Bag</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
                <span className="text-xs font-mono font-bold text-[#522C28]/60 uppercase">
                  Step 1 of 2 Below ↓
                </span>
              </div>
            </div>

            {/* Right Hero Column: Visual Hero Stage (All 4 Packets Elevated & Visible + Mascot Fox) */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <div className="relative w-full max-w-lg flex flex-col items-center justify-center -translate-y-2 sm:-translate-y-4">
                {/* Warm Studio Glow */}
                <div className="absolute inset-0 m-auto w-64 sm:w-80 h-64 sm:h-80 bg-gradient-to-tr from-[#FAC537]/40 via-[#E53925]/25 to-transparent rounded-full blur-3xl pointer-events-none" />

                {/* Floating Bundle Badge */}
                <div className="relative z-30 mb-4 bg-[#25100E] text-[#FAC537] border-2 border-[#FAC537] px-4 py-1.5 rounded-full shadow-xl flex items-center gap-1.5 rotate-[-2deg] self-center lg:self-start">
                  <Sparkles className="w-3.5 h-3.5 text-[#FFCD3C] fill-[#FFCD3C]" />
                  <span className="font-display text-xs uppercase font-black text-[#FFCD3C] tracking-wide">
                    CUSTOM 4, 6 OR 12 PACK
                  </span>
                </div>

                {/* 4 Packets Lineup + Mascot Staging - All 4 Packets Elevated & 100% Clearly Visible */}
                <div className="relative flex items-end justify-center w-full max-w-sm sm:max-w-md h-52 sm:h-64 lg:h-72">
                  {/* 1. Cheddar Cheese (Left fan) */}
                  <div className="relative -mr-6 sm:-mr-8 z-10 -rotate-12 transition-transform duration-300 hover:scale-110 hover:z-40">
                    <img
                      src="/packets/cheddar-cheese.png"
                      alt="Cheddar Cheese"
                      className="h-36 sm:h-44 lg:h-52 w-auto object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.35)]"
                    />
                  </div>

                  {/* 2. Peri Peri (Center-Left) */}
                  <div className="relative -mr-5 sm:-mr-7 z-20 -rotate-4 -translate-y-2 transition-transform duration-300 hover:scale-110 hover:z-40">
                    <img
                      src="/packets/peri-peri.png"
                      alt="Peri Peri"
                      className="h-40 sm:h-48 lg:h-56 w-auto object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.4)]"
                    />
                  </div>

                  {/* 3. Cream & Onion (Center-Right) */}
                  <div className="relative -mr-5 sm:-mr-7 z-30 rotate-3 -translate-y-2.5 transition-transform duration-300 hover:scale-110 hover:z-40">
                    <img
                      src="/packets/cream-n-onion.png"
                      alt="Cream & Onion"
                      className="h-40 sm:h-48 lg:h-56 w-auto object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.4)]"
                    />
                  </div>

                  {/* 4. Himalayan Pink Salt (Right - 100% visible, not hidden behind anything) */}
                  <div className="relative z-10 rotate-12 transition-transform duration-300 hover:scale-110 hover:z-40">
                    <img
                      src="/packets/himalayan-salt.png"
                      alt="Himalayan Pink Salt"
                      className="h-36 sm:h-44 lg:h-52 w-auto object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.35)]"
                    />
                  </div>

                  {/* Mascot Fox with Sunglasses in Front */}
                  <img
                    src="/Sunglasses Fox With Sweeping Tail.png"
                    alt="Pop Culture Fox Mascot"
                    className="pointer-events-none select-none absolute -bottom-3 -left-4 sm:-left-8 z-40 w-[120px] sm:w-[155px] lg:w-[180px] h-auto object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.3)]"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Edge-to-edge Marquee underneath Hero */}
      <div className="w-screen relative left-1/2 -translate-x-1/2 overflow-hidden border-b-2 border-[#25100E] shadow-sm select-none">
        <InfiniteAssetMarquee text="BUILD YOUR OWN BAG" />
      </div>

      {/* Main Container */}
      <main id="bag-builder-steps" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-32 sm:pb-40">

        {/* STEP 1: Interactive Bag Stage (Starts Empty, Min. 4 Packs) */}
        <div className="mb-12 bg-white rounded-3xl border-2 border-[#522C28]/15 p-5 sm:p-8 shadow-sm">
          
          {/* Header of Stage */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#522C28]/10">
            <div>
              <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#522C28]/80 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#25100E] text-[#FFF8EE] inline-flex items-center justify-center text-[10px]">1</span>
                <span>Your Custom Snack Bag</span>
              </h2>
              <p className="text-xs font-bold text-[#522C28]/70 mt-0.5">
                {slots.length} {slots.length === 1 ? "pack" : "packs"} added • Minimum {MIN_BAG_PACKS} packs required
              </p>
            </div>

            <div className="flex items-center gap-2">
              {slots.length > 0 && (
                <button
                  onClick={handleResetBag}
                  className="px-3 py-1.5 rounded-full border border-[#522C28]/20 text-[11px] font-black uppercase tracking-wider hover:bg-red-50 hover:text-red-600 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Empty Bag</span>
                </button>
              )}
            </div>
          </div>

          {/* Persona Live Badge */}
          <div className="mt-4 p-3.5 sm:p-4 rounded-2xl bg-[#FFF8EE] border border-[#522C28]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="text-2xl sm:text-3xl">🎭</span>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#522C28]/60">
                  BAG FLAVOUR PERSONA
                </span>
                <h4 className="font-display text-base sm:text-lg font-black uppercase text-[#25100E]">
                  {bagPersona.title}
                </h4>
                <p className="text-xs text-[#522C28]/80 font-medium">
                  {bagPersona.desc}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Box Visual Slots Grid */}
          <div className="mt-6">
            <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-4 lg:grid-cols-6">
              {[...Array(Math.max(MIN_BAG_PACKS, slots.length))].map((_, index) => {
                const flavourId = slots[index];
                const flavour = flavourId
                  ? FLAVOURS.find((f) => f.id === flavourId)
                  : null;

                if (flavour) {
                  return (
                    <div
                      key={index}
                      className="group relative rounded-2xl p-3 flex flex-col items-center justify-between text-center transition-all duration-300 hover:-translate-y-1 shadow-sm border-2 animate-scale-up"
                      style={{
                        backgroundColor: `${flavour.accentBg}15`,
                        borderColor: flavour.themeColor,
                      }}
                    >
                      {/* Slot number badge */}
                      <span className="absolute top-2 left-2 text-[9px] font-black uppercase px-1.5 py-0.5 rounded-md bg-black/60 text-white">
                        #{index + 1}
                      </span>

                      {/* Remove button */}
                      <button
                        onClick={() => handleRemoveSlotIndex(index)}
                        aria-label={`Remove ${flavour.name}`}
                        className="absolute top-2 right-2 w-6 h-6 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center transition-transform hover:scale-110 shadow-sm cursor-pointer z-10"
                      >
                        <X className="w-3.5 h-3.5 stroke-[3]" />
                      </button>

                      {/* Packet Image */}
                      <div className="my-2 h-24 sm:h-28 flex items-center justify-center">
                        <img
                          src={flavour.image}
                          alt={flavour.name}
                          className="h-full w-auto object-contain drop-shadow-md group-hover:scale-105 transition-transform"
                        />
                      </div>

                      {/* Name */}
                      <div className="w-full">
                        <p className="text-[11px] font-black uppercase text-[#25100E] truncate">
                          {flavour.name}
                        </p>
                      </div>
                    </div>
                  );
                }

                // Empty Slot
                return (
                  <div
                    key={index}
                    onClick={() => {
                      const el = document.getElementById("flavour-picker");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="rounded-2xl border-2 border-dashed border-[#522C28]/25 p-4 flex flex-col items-center justify-center text-center min-h-[140px] sm:min-h-[160px] bg-[#FFF8EE]/40 text-[#522C28]/60 hover:border-[#E53925] hover:bg-[#FFF8EE] hover:scale-102 transition-all cursor-pointer group"
                    title="Click to pick a flavour below"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#522C28]/10 group-hover:bg-[#E53925] group-hover:text-white flex items-center justify-center text-xs font-black text-[#522C28]/60 transition-colors mb-2">
                      +
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#522C28]/70 group-hover:text-[#E53925]">
                      Empty Slot #{index + 1}
                    </span>
                    <span className="text-[9px] text-[#522C28]/50 group-hover:text-[#522C28]/80 mt-0.5">
                      Tap to choose flavour
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* STEP 2: Flavour Picker Deck */}
        <div id="flavour-picker" className="mb-12 scroll-mt-24">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#522C28]/80 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#25100E] text-[#FFF8EE] inline-flex items-center justify-center text-[10px]">2</span>
              <span>Pick Your Flavours</span>
            </h2>
            <span className="text-[11px] font-bold text-[#522C28]/60">
              Tap any card to add to your bag
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FLAVOURS.map((f) => {
              const currentCount = counts[f.id] || 0;
              return (
                <div
                  key={f.id}
                  onClick={() => handleAddFlavour(f.id)}
                  className={`bg-white rounded-3xl border-2 p-4 sm:p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-all cursor-pointer hover:-translate-y-1 ${
                    currentCount > 0
                      ? "border-[#25100E]/40 ring-2 ring-[#FFCD3C]/40"
                      : "border-[#522C28]/15 hover:border-[#E53925]/50"
                  }`}
                >
                  <div>
                    {/* Badge */}
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: `${f.themeColor}18`,
                          color: f.themeColor,
                        }}
                      >
                        {f.badge}
                      </span>

                      {currentCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-[#25100E] text-[#FFCD3C] text-[10px] font-black uppercase">
                          {currentCount} in bag
                        </span>
                      )}
                    </div>

                    {/* Image stage */}
                    <div className="h-40 sm:h-44 flex items-center justify-center my-2 relative">
                      <div
                        className="absolute inset-4 rounded-full blur-xl opacity-20 pointer-events-none"
                        style={{ backgroundColor: f.themeColor }}
                      />
                      <img
                        src={f.image}
                        alt={f.name}
                        className="h-full w-auto object-contain drop-shadow-xl hover:scale-105 transition-transform"
                      />
                    </div>

                    {/* Title & Notes */}
                    <div className="flex items-center justify-between gap-2 mt-2">
                      <h3 className="font-display text-base sm:text-lg font-black uppercase text-[#25100E]">
                        {f.name}
                      </h3>
                      <span className="shrink-0 px-2 py-0.5 rounded-md bg-[#25100E] text-[#FFCD3C] font-mono text-xs font-black">
                        ₹{f.price}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-1 mt-0.5">
                      <p className="text-[11px] font-bold text-[#522C28]/70">
                        {f.tagline}
                      </p>
                      <span className="text-[10px] font-black text-[#E53925] uppercase tracking-wider shrink-0">
                        {f.weight}
                      </span>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-[#522C28]/10 flex flex-col gap-0.5">
                      {f.notes.map((n, i) => (
                        <span key={i} className="text-[10px] font-semibold text-[#522C28]/60 flex items-center gap-1">
                          <Check className="w-2.5 h-2.5 text-[#3CA837]" />
                          <span>{n}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Quantity Stepper & Direct Add Button */}
                  <div className="mt-4 pt-3 border-t border-[#522C28]/10 flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => handleRemoveFlavour(f.id)}
                        disabled={currentCount === 0}
                        aria-label={`Decrease ${f.name}`}
                        className="w-8 h-8 rounded-full border border-[#522C28]/20 flex items-center justify-center text-[#522C28] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#522C28]/10 active:scale-95 transition-all cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-display text-base font-black w-6 text-center text-[#25100E]">
                        {currentCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAddFlavour(f.id)}
                        aria-label={`Increase ${f.name}`}
                        className="w-8 h-8 rounded-full bg-[#25100E] text-[#FFF8EE] flex items-center justify-center hover:bg-[#1A0A09] active:scale-95 transition-all cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 stroke-[3]" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddFlavour(f.id);
                      }}
                      className="px-3.5 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider text-white bg-[#E53925] hover:bg-[#C92328] transition-all active:scale-95 cursor-pointer shadow-xs"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* STEP 4: Bag Calculation Breakdown */}
        <div className="mb-14 rounded-3xl bg-white border-2 border-[#25100E]/15 p-5 sm:p-7 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#25100E]/10 pb-4">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#E53925]">
                ✦ BAG SUMMARY &amp; PRICING ✦
              </span>
              <h3 className="font-display text-lg sm:text-2xl font-black uppercase text-[#25100E] mt-0.5">
                {slots.length > 0 ? `${slots.length}-Pack Custom Bag` : "Custom Bag"} Breakdown
              </h3>
            </div>
            <div className="flex items-center gap-2 bg-[#FFF8EE] px-4 py-1.5 rounded-full border border-[#25100E]/10">
              <span className="text-xs font-bold text-[#522C28]/70">Minimum:</span>
              <span className="font-display text-base font-black text-[#E53925]">
                {MIN_BAG_PACKS} Packs
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-5">
            <div className="bg-[#FFF8EE]/60 p-3.5 rounded-2xl border border-[#25100E]/08">
              <span className="text-[10px] font-bold uppercase text-[#522C28]/60 block">Packs Chosen</span>
              <span className="font-display text-base sm:text-lg font-black text-[#25100E] mt-0.5 block">
                {slots.length} {slots.length === 1 ? "Pack" : "Packs"}
              </span>
              <span className="text-[10px] text-[#522C28]/70">
                {isBagReady ? "✅ Ready to add to cart" : `Add ${MIN_BAG_PACKS - slots.length} more (min. ${MIN_BAG_PACKS})`}
              </span>
            </div>
            <div className="bg-[#FFF8EE]/60 p-3.5 rounded-2xl border border-[#25100E]/08">
              <span className="text-[10px] font-bold uppercase text-[#522C28]/60 block">Raw Makhana</span>
              <span className="font-display text-base sm:text-lg font-black text-[#2D6A4F] mt-0.5 block">
                {counts["raw-makhana"] || 0} × 250g
              </span>
              <span className="text-[10px] text-[#522C28]/70">
                {(counts["raw-makhana"] || 0) > 0 ? `Adds ₹${(counts["raw-makhana"] || 0) * 449}` : "None added yet"}
              </span>
            </div>
            <div className="bg-[#FFF8EE]/60 p-3.5 rounded-2xl border border-[#25100E]/08">
              <span className="text-[10px] font-bold uppercase text-[#522C28]/60 block">Shipping</span>
              <span className="font-display text-base sm:text-lg font-black text-[#3CA837] mt-0.5 block">
                {totalBoxPrice >= 699 ? "FREE" : slots.length > 0 ? "₹80" : "Free ₹699+"}
              </span>
              <span className="text-[10px] text-[#522C28]/70">
                {totalBoxPrice >= 699 ? "Free delivery unlocked" : "Free delivery above ₹699"}
              </span>
            </div>
            <div className="bg-[#25100E] p-3.5 rounded-2xl text-white">
              <span className="text-[10px] font-bold uppercase text-white/60 block">Total Bag Price</span>
              <span className="font-display text-xl sm:text-2xl font-black text-[#FFCD3C] mt-0.5 block">
                ₹{totalBoxPrice}
              </span>
              <span className="text-[10px] text-white/80">
                {slots.length === 0 ? "Add packs to see total" : `${slots.length} packs selected`}
              </span>
            </div>
          </div>
        </div>

        {/* Brand Promise Banner */}
        <div className="rounded-3xl bg-[#25100E] text-[#FFF8EE] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-4xl">🚚</span>
            <div>
              <h3 className="font-display text-lg sm:text-xl font-black uppercase text-[#FFCD3C]">
                FRESHLY ROASTED TO ORDER
              </h3>
              <p className="text-xs sm:text-sm text-white/70 mt-0.5">
                Every custom bag is hand-packed with freshly roasted makhana pouches and sealed for maximum crunch.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#FFCD3C]">
                ZERO PALM OIL
              </span>
              <p className="text-xs font-bold text-white">Slow-Roasted, Never Fried</p>
            </div>
          </div>
        </div>

      </main>

      {/* Floating Bottom Bar (Clear, Interactive, Unblocked) */}
      <aside aria-label="Build a bag summary" className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t-2 border-[#522C28]/15 px-4 sm:px-8 py-3 sm:py-3.5 shadow-[0_-8px_30px_rgba(0,0,0,0.12)]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          
          {/* Left summary & Price Calculation */}
          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-xl sm:text-2xl font-black text-[#25100E]">
                  ₹{totalBoxPrice}
                </span>
                {(counts["raw-makhana"] || 0) > 0 && (
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#2D6A4F] text-white">
                    {counts["raw-makhana"]}× Raw 250g
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#522C28]/70 font-semibold mt-0.5">
                {slots.length} {slots.length === 1 ? "pack" : "packs"} chosen • Min. {MIN_BAG_PACKS} packs
              </p>
            </div>

            {/* Visual minimum-4 progress meter */}
            <div className="flex flex-col items-end sm:items-start gap-1">
              <div className="flex items-center gap-1">
                {[...Array(Math.max(MIN_BAG_PACKS, Math.min(slots.length, 12)))].map((_, i) => (
                  <span
                    key={i}
                    className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
                      i < slots.length ? "bg-[#E53925]" : "bg-[#522C28]/20"
                    }`}
                  />
                ))}
              </div>
              <span className="text-[9px] font-mono font-bold text-[#522C28]/60">
                {isBagReady ? `${slots.length} packs ready` : `${slots.length}/${MIN_BAG_PACKS} min`}
              </span>
            </div>
          </div>

          {/* Right Action CTA */}
          <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
            <button
              onClick={
                isBagReady
                  ? handleAddBoxToCart
                  : () => {
                      const el = document.getElementById("flavour-picker");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }
              }
              className={`w-full sm:w-auto px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-black text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95 ${
                isBagReady
                  ? "bg-[#25100E] text-[#FFCD3C] hover:bg-[#1A0A09] hover:scale-105 ring-2 ring-[#FFCD3C]/70 shadow-[0_6px_20px_rgba(37,16,14,0.35)]"
                  : "bg-[#E53925] text-white hover:bg-[#C92328] hover:scale-102 shadow-[0_4px_16px_rgba(229,57,37,0.3)]"
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>
                {isBagReady
                  ? `Add Custom Bag to Cart • ₹${totalBoxPrice}`
                  : `Add ${MIN_BAG_PACKS - slots.length} More Pack${MIN_BAG_PACKS - slots.length > 1 ? "s" : ""} (Min. ${MIN_BAG_PACKS})`}
              </span>
            </button>
          </div>

        </div>
      </aside>

      {/* BOTTOM SINGLE SIGNATURE MARQUEE RIBBON */}
      <InfiniteAssetMarquee text="THE COOLEST WAY TO SNACK BETTER" />
    </div>
  );
}
