"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useState, useRef, useEffect, useCallback } from "react";
import { Plus, Minus, RotateCcw } from "lucide-react";

const MIN_SCALE = 1;
const MAX_SCALE = 3;
const ZOOM_STEP = 0.25;
const WHEEL_SENSITIVITY = 0.001;

const locations = [
  {
    id: "aceh",
    name: "Kajhu, Kec. Baitussalam, Kabupaten Aceh Besar, Aceh",
    label: "Head Office",
    top: "4%",
    left: "5%",
    color: "#3B82F6",
    glow: "#3B82F6",
    pulse: true,
  },
];

export default function MapComponent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [activeLocation, setActiveLocation] = useState<string | null>(null);
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);

  // 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-1, 1], [6, -6]), { stiffness: 120, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-1, 1], [-8, 8]), { stiffness: 120, damping: 25 });

  const handleMouseMove3D = useCallback(
    (e: React.MouseEvent<Element>) => {
      if (isDragging) return;
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX.set((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2));
      mouseY.set((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2));
    },
    [isDragging, mouseX, mouseY]
  );

  const resetTilt = useCallback(() => {
    if (!isDragging) { mouseX.set(0); mouseY.set(0); }
  }, [isDragging, mouseX, mouseY]);

  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setScale((p) => Math.min(Math.max(p + -e.deltaY * WHEEL_SENSITIVITY, MIN_SCALE), MAX_SCALE));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    handleMouseMove3D(e);
    if (!isDragging) return;
    setPosition({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };
  const stopDragging = () => setIsDragging(false);

  const zoomIn = () => setScale((p) => Math.min(p + ZOOM_STEP, MAX_SCALE));
  const zoomOut = () => setScale((p) => Math.max(p - ZOOM_STEP, MIN_SCALE));
  const reset = () => { setScale(1); setPosition({ x: 0, y: 0 }); mouseX.set(0); mouseY.set(0); };

  return (

    <div className="relative w-full h-full min-h-80 sm:min-h-100" style={{ perspective: "1200px" }}>
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 60%, rgba(59,130,246,0.15) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* 3D wrapper */}
      <motion.div
        ref={containerRef}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", height: "100%" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => { resetTilt(); stopDragging(); }}
        className="relative h-full"
      >
        {/* Floating shadow */}
        <div
          className="absolute -bottom-6 left-1/2 w-4/5 h-10 rounded-full pointer-events-none"
          style={{ background: "rgba(30,60,180,0.2)", filter: "blur(24px)", transform: "translateX(-50%)" }}
        />

        {/* Card */}
        <motion.div
          ref={mapRef}
          onMouseDown={handleMouseDown}
          onMouseUp={stopDragging}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden flex flex-col h-full cursor-grab active:cursor-grabbing touch-none select-none"
          style={{
            background: "linear-gradient(135deg, #060d1f 0%, #091428 40%, #0a1835 70%, #060f22 100%)",
            border: "1px solid rgba(99,152,255,0.15)",
            boxShadow: "0 2px 0 rgba(99,152,255,0.08) inset, 0 -1px 0 rgba(0,0,0,0.6) inset, 0 30px 80px rgba(0,0,20,0.7)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Grid */}
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage: "linear-gradient(rgba(100,160,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(100,160,255,1) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          {/* Scanline */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "linear-gradient(to bottom, transparent 45%, rgba(59,130,246,0.03) 50%, transparent 55%)" }}
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear", repeatDelay: 4 }}
          />

          {/* Vignette */}
          <div
            className="absolute inset-0 pointer-events-none rounded-3xl"
            style={{ background: "radial-gradient(ellipse at center, transparent 50%, rgba(2,6,20,0.65) 100%)" }}
          />

          {/* ── TOP BAR ── */}
          <div className="relative z-10 flex items-center justify-between px-4 sm:px-5 pt-4 sm:pt-5 pb-2 shrink-0">
            {/* Badge */}
            <div
              className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-medium uppercase flex items-center gap-1.5 shrink-0"
              style={{
                background: "rgba(59,130,246,0.12)",
                border: "1px solid rgba(59,130,246,0.25)",
                color: "rgba(147,197,253,0.9)",
                letterSpacing: "0.1em",
              }}
            >
              <span
                className="inline-block w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: "#3B82F6", boxShadow: "0 0 6px #3B82F6" }}
              />
              <span className="hidden sm:inline">Wilayah Layanan</span>
              <span className="sm:hidden">Layanan</span>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-3 sm:gap-4">
              {[
                { value: "34", label: "Provinsi" },
                { value: "60+", label: "Titik" },
              ].map((s) => (
                <div key={s.label} className="text-right">
                  <p
                    className="text-sm sm:text-base font-bold tabular-nums leading-none"
                    style={{ color: "#93C5FD", textShadow: "0 0 16px rgba(59,130,246,0.6)" }}
                  >
                    {s.value}
                  </p>
                  <p className="text-[8px] sm:text-[9px] mt-0.5" style={{ color: "rgba(148,163,184,0.55)" }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── MAP ── */}
          <div className="relative flex-1 flex items-center justify-center overflow-hidden px-2">
            <motion.div
              animate={{ scale, x: position.x, y: position.y }}
              transition={{ type: "spring", stiffness: 200, damping: 28 }}
              className="relative w-full flex items-center justify-center"
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "radial-gradient(ellipse 70% 40% at 50% 55%, rgba(59,130,246,0.1) 0%, transparent 70%)",
                  filter: "blur(20px)",
                }}
              />

              <img
                src="/assets/id.svg"
                alt="Peta Indonesia"
                draggable={false}
                className="w-full h-auto pointer-events-none"
                style={{ filter: "brightness(0) invert(1) opacity(0.75) drop-shadow(0 0 10px rgba(59,130,246,0.45))" }}
              />

              {/* Markers */}
              {locations.map((loc) => (
                <div key={loc.id} className="absolute z-20" style={{ top: loc.top, left: loc.left }}>
                  {loc.pulse && [1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      className="absolute rounded-full border"
                      style={{ borderColor: loc.glow, top: "50%", left: "50%", transform: "translate(-50%,-50%)" }}
                      animate={{ width: [8, 40], height: [8, 40], opacity: [0.7, 0] }}
                      transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.8, ease: "easeOut" }}
                    />
                  ))}

                  <motion.div
                    className="relative w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full cursor-pointer"
                    style={{ backgroundColor: loc.color, boxShadow: `0 0 12px 4px ${loc.glow}99, 0 0 4px ${loc.glow}` }}
                    whileHover={{ scale: 1.8 }}
                    onMouseEnter={() => setHoveredLocation(loc.id)}
                    onMouseLeave={() => setHoveredLocation(null)}
                    onClick={() => setActiveLocation(activeLocation === loc.id ? null : loc.id)}
                  />

                  <motion.div
                    animate={{
                      opacity: hoveredLocation === loc.id || activeLocation === loc.id ? 1 : 0,
                      y: hoveredLocation === loc.id || activeLocation === loc.id ? -2 : 4,
                      scale: hoveredLocation === loc.id || activeLocation === loc.id ? 1 : 0.9,
                    }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-4 top-0 whitespace-nowrap pointer-events-none z-30"
                    style={{
                      background: "rgba(6,13,31,0.95)",
                      border: `1px solid ${loc.color}55`,
                      borderRadius: "10px",
                      padding: "5px 10px",
                      boxShadow: `0 4px 24px rgba(0,0,0,0.5)`,
                    }}
                  >
                    <p className="text-[10px] sm:text-[11px] font-semibold text-white tracking-wide">{loc.name}</p>
                    <p className="text-[8px] sm:text-[9px] mt-0.5" style={{ color: loc.color }}>{loc.label}</p>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── BOTTOM BAR: zoom controls ── */}
          <div className="relative z-10 flex items-center justify-end gap-2 px-4 sm:px-5 pb-4 sm:pb-5 pt-2 shrink-0">
            <span
              className="text-[9px] sm:text-[10px] font-mono tabular-nums"
              style={{ color: "rgba(147,197,253,0.4)" }}
            >
              {Math.round(scale * 100)}%
            </span>

            <motion.button
              onClick={reset}
              className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-xl text-white/40 hover:text-white/80 transition-colors"
              style={{ background: "rgba(6,13,31,0.85)", border: "1px solid rgba(99,152,255,0.12)" }}
              whileHover={{ backgroundColor: "rgba(59,130,246,0.15)" }}
              whileTap={{ rotate: -180, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <RotateCcw size={10} />
            </motion.button>

            <div
              className="flex overflow-hidden rounded-xl"
              style={{ background: "rgba(6,13,31,0.85)", border: "1px solid rgba(99,152,255,0.12)" }}
            >
              <motion.button
                onClick={zoomOut}
                disabled={scale <= MIN_SCALE}
                className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-white/60 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                style={{ borderRight: "1px solid rgba(99,152,255,0.1)" }}
                whileHover={{ backgroundColor: "rgba(59,130,246,0.2)" }}
                whileTap={{ scale: 0.9 }}
              >
                <Minus size={11} />
              </motion.button>
              <motion.button
                onClick={zoomIn}
                disabled={scale >= MAX_SCALE}
                className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-white/60 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                whileHover={{ backgroundColor: "rgba(59,130,246,0.2)" }}
                whileTap={{ scale: 0.9 }}
              >
                <Plus size={11} />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}