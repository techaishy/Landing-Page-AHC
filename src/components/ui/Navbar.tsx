"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    "Beranda",
    "Tentang Kami",
    "Layanan",
    "Kontak",
    "Kuesioner",
  ];

const scrollTo = (item: string) => {
  const id = item.toLowerCase().replace(/\s/g, "");

  if (item === "Kuesioner") {
    router.push("/kuesioner");
    setOpen(false);
    return;
  }

  // Kalau bukan di landing → pindah + hash
  if (pathname !== "/") {
    router.push(`/#${id}`);
    setOpen(false);
    return;
  }

  // Kalau di landing → update hash manual
  window.history.pushState(null, "", `#${id}`);

  if (id === "beranda") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }

  setOpen(false);
};


  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 left-0 right-0 z-50"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div
          className="h-16 flex items-center justify-between rounded-2xl
          bg-white/5 backdrop-blur-xl border border-white/10
          shadow-[0_8px_30px_rgba(0,0,0,0.25)] px-4 sm:px-6"
        >
          {/* LOGO */}
          <button
            onClick={() => scrollTo("Beranda")}
            className="flex items-center gap-4 text-white font-semibold cursor-pointer hover:text-indigo-400/90 transition"
          >
            <img src="/LOGO.png" alt="Logo AISHY" className="h-10 w-auto" />
            <div className="w-px h-8 bg-white/30" />
           <span className="text-sm leading-tight tracking-wide text-left block">
  PT. AISHY HEALTH <br /> CALIBRATION
</span>

          </button>

          {/* NAV DESKTOP */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className="relative text-sm text-gray-200 hover:text-white transition group"
              >
                {item}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-0.5
                  bg-blue-400 transition-all group-hover:w-full"
                />
              </button>
            ))}
          </nav>

          {/* TOGGLE MOBILE */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white"
            aria-label="Toggle Menu"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* NAV MOBILE */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mt-3 mx-6 rounded-2xl
              bg-black/80 backdrop-blur-xl border border-white/10
              shadow-xl px-6 py-6 space-y-5"
          >
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className="block text-gray-200 hover:text-white text-base transition w-full text-left"
              >
                {item}
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
