import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const Background = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 50, stiffness: 250, mass: 0.6 };
  const spotlightX = useSpring(mouseX, springConfig);
  const spotlightY = useSpring(mouseY, springConfig);

  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // If screen is mobile/touch, skip mouse events to optimize performance
    if (window.matchMedia("(max-width: 768px)").matches) return;

    const handleMouseMove = (e) => {
      // Center the 400px wide spotlight on the cursor position
      mouseX.set(e.clientX - 200);
      mouseY.set(e.clientY - 200);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      
      const isClickable =
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.classList.contains("cursor-pointer");

      setIsHovered(isClickable);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden
      className="fixed inset-0 -z-50 overflow-hidden bg-[#101318]"
    >
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[20px_20px] sm:bg-size-[30px_30px] lg:bg-size-[40px_40px]" />
      
      {/* Ambient Floating Blurs */}
      <motion.div
        animate={{ x: [0, 150, 0], y: [0, -100, 0] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 left-1/3 w-48 h-48 sm:w-64 sm:h-64 lg:w-96 lg:h-96 bg-cyan-500/5 rounded-full blur-[60px] sm:blur-[90px] lg:blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -150, 0], y: [0, 100, 0] }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-1/4 right-1/4 w-44 h-44 sm:w-60 sm:h-60 lg:w-92 lg:h-92 bg-emerald-500/5 rounded-full blur-[60px] sm:blur-[90px] lg:blur-[120px] pointer-events-none"
      />

      {/* Dynamic Interactive Mouse Spotlight (Teal & Emerald) */}
      <motion.div
        style={{
          x: spotlightX,
          y: spotlightY,
          width: isHovered ? 500 : 400,
          height: isHovered ? 500 : 400,
          background: isHovered
            ? "radial-gradient(circle, rgba(39, 203, 203, 0.22) 0%, rgba(38, 216, 104, 0.08) 50%, transparent 80%)"
            : "radial-gradient(circle, rgba(39, 203, 203, 0.14) 0%, rgba(38, 216, 104, 0.04) 50%, transparent 80%)",
        }}
        className="pointer-events-none fixed top-0 left-0 z-[-40] rounded-full blur-[70px] transition-all duration-300 ease-out hidden md:block"
      />
    </motion.div>
  );
};

export default Background;