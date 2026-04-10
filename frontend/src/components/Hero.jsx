import React from "react";
import HeroImage from "../assets/hero.png";
import { motion } from "framer-motion";

const fadeLeft = { hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0 } };
const fadeRight = { hidden: { opacity: 0, x: 40 }, show: { opacity: 1, x: 0 } };
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] } },
});

const Hero = () => {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200">
      <div className="flex flex-col sm:flex-row min-h-[480px]">

        {/* Left Side */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-full sm:w-1/2 flex items-center justify-center py-14 px-10"
        >
          <div className="text-[#414141]">

            {/* Eyebrow tag */}
            <motion.div variants={fadeUp(0.2)} initial="hidden" animate="show"
              className="flex items-center gap-2 mb-5">
              <span className="h-[2px] w-8 bg-[#ff6825] rounded-full animate-[shimmer_2.4s_ease-in-out_infinite]" />
              <p className="font-medium text-xs tracking-widest uppercase text-gray-500">
                Our Bestseller
              </p>
            </motion.div>

            {/* Title */}
            <motion.h1 variants={fadeUp(0.35)} initial="hidden" animate="show"
              className="text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight mb-6">
              Latest<br />
              <span className="text-[#ff6825]">Arrivals</span>
            </motion.h1>

            {/* CTA */}
            <motion.div variants={fadeUp(0.5)} initial="hidden" animate="show">
              <button className="group flex items-center gap-3">
                <p className="font-semibold text-sm tracking-widest uppercase
                              transition-colors duration-300 group-hover:text-[#ff6825]">
                  Shop Now
                </p>
                <span className="h-[2px] w-9 bg-[#ff6825] rounded-full
                                 transition-all duration-500 group-hover:w-16" />
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div variants={fadeUp(0.65)} initial="hidden" animate="show"
              className="flex gap-8 mt-8">
              {[
                { num: "240+", desc: "New styles" },
                { num: "4.9★", desc: "Avg rating" },
                { num: "Free", desc: "Shipping" },
              ].map(({ num, desc }) => (
                <div key={desc}>
                  <p className="text-xl font-medium text-[#ff6825]">{num}</p>
                  <p className="text-xs text-gray-400 tracking-wide">{desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Right Side — Image */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="w-full sm:w-1/2 relative overflow-hidden bg-gradient-to-br from-[#1a0a00] to-[#3d1a08]"
        >
          {/* Dot grid overlay */}
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(#ff6825 1px, transparent 1px)", backgroundSize: "18px 18px" }} />

          {/* Trending badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-[12%] right-[8%] bg-white/90 backdrop-blur-sm
                       border border-gray-200 rounded-lg px-3 py-2 shadow-sm"
          >
            <p className="text-[10px] text-gray-400 uppercase tracking-wider">
              <span className="inline-block w-2 h-2 rounded-full bg-[#ff6825] mr-1 animate-pulse" />
              Trending now
            </p>
            <p className="text-sm font-medium text-gray-800 mt-0.5">Summer Drop '26</p>
          </motion.div>

          {/* New-in badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-[12%] left-[8%] bg-white/90 backdrop-blur-sm
                       border border-gray-200 rounded-lg px-3 py-2 shadow-sm"
          >
            <p className="text-[10px] text-gray-400 uppercase tracking-wider">New in</p>
            <p className="text-sm font-medium text-gray-800 mt-0.5">240 styles added</p>
          </motion.div>

          {/* Hero image with float animation */}
          <img
            src={HeroImage}
            alt="Latest arrivals"
            className="w-full h-full object-cover object-top"
          />
        </motion.div>

      </div>
    </div>
  );
};

export default Hero;