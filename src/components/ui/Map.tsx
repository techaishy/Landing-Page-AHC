"use client";

import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Plus, Minus } from "lucide-react";

const MIN_SCALE = 1;
const MAX_SCALE = 2.5;
const ZOOM_STEP = 0.2;
const WHEEL_SENSITIVITY = 0.001;

export default function MapComponent() {
  const mapRef = useRef<HTMLDivElement>(null);

  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [activeLocation, setActiveLocation] = useState<string | null>(null);

  /* =========================
     Wheel Zoom
  ========================== */
  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();

      setScale((prev) => {
        const next = prev + -e.deltaY * WHEEL_SENSITIVITY;
        return Math.min(Math.max(next, MIN_SCALE), MAX_SCALE);
      });
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  /* =========================
     Drag Logic
  ========================== */
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;

    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const stopDragging = () => setIsDragging(false);

  /* =========================
     Button Zoom
  ========================== */
  const zoomIn = () =>
    setScale((prev) => Math.min(prev + ZOOM_STEP, MAX_SCALE));

  const zoomOut = () =>
    setScale((prev) => Math.max(prev - ZOOM_STEP, MIN_SCALE));

  return (
    <div className="relative w-full">

      {/* Ambient Background Glow */}
      <div className="absolute -inset-20 bg-linear-to-r from-blue-600/20 via-indigo-500/10 to-blue-600/20 blur-3xl opacity-70 rounded-full" />

      <motion.div
        ref={mapRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative rounded-3xl border border-white/10 
                   bg-linear-to-br from-white/5 to-white/10 
                   backdrop-blur-xl overflow-hidden 
                   min-h-130 flex items-center justify-center
                   cursor-grab active:cursor-grabbing
                   touch-none select-none"
      >

        {/* ================= Zoom Controls ================= */}
        <div className="absolute bottom-6 right-6 z-30">

          <div className="flex flex-col items-center 
                          bg-black/50 backdrop-blur-xl
                          border border-white/10
                          rounded-2xl shadow-2xl overflow-hidden">

            <button
              onClick={zoomIn}
              disabled={scale >= MAX_SCALE}
              className="w-12 h-12 flex items-center justify-center
                         text-white hover:bg-blue-600/30
                         transition-all duration-300
                         disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Plus size={18} />
            </button>

            <div className="w-full h-px bg-white/10" />

            <button
              onClick={zoomOut}
              disabled={scale <= MIN_SCALE}
              className="w-12 h-12 flex items-center justify-center
                         text-white hover:bg-blue-600/30
                         transition-all duration-300
                         disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Minus size={18} />
            </button>
          </div>

          <div className="mt-3 text-center text-xs text-white/60">
            {Math.round(scale * 100)}%
          </div>
        </div>

        {/* ================= Map Layer ================= */}
        <motion.div
          animate={{ scale, x: position.x, y: position.y }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className="relative w-full flex items-center justify-center"
        >
          <img
            src="/assets/id.svg"
            alt="Peta Indonesia"
            draggable={false}
            className="w-full h-auto opacity-85 pointer-events-none"
          />

          {/* Aceh Marker */}
          <div className="absolute top-[4%] left-[5%]">
            <motion.div
              className="w-2.5 h-2.5 bg-blue-500 rounded-full 
                         shadow-md shadow-blue-500/60 
                         cursor-pointer relative z-10"
              whileHover={{ scale: 1.5 }}
              onMouseEnter={() => setActiveLocation("Aceh Besar")}
              onMouseLeave={() => setActiveLocation(null)}
            />

            <motion.div
              className="absolute inset-0 rounded-full bg-blue-500"
              animate={{ scale: [1, 3, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
          </div>

        </motion.div>
      </motion.div>

      {/* ================= Tooltip ================= */}
      {activeLocation && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-6 right-6 bg-black/80 text-white 
                     text-xs px-4 py-2 rounded-xl 
                     border border-white/10 shadow-xl"
        >
          Head Office: {activeLocation}
        </motion.div>
      )}
    </div>
  );
}