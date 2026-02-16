"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const navItems = ["Beranda", "Tentang Kami", "Layanan", "Kontak", "Kuesioner"];

const scrollTo = (item: string) => {
  const id = item.toLowerCase().replace(/\s/g, "");

  if (item === "Kuesioner") {
    router.push("/kuesioner");
    setOpen(false);
    return;
  }

  if (item === "Beranda") {
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push("/"); // pindah ke landing page
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 100); // tunggu 100ms supaya DOM sudah render
    }
    setOpen(false);
    return;
  }

  if (pathname === "/") {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  } else {
    router.push("/"); // pindah ke landing page
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 100);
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
          shadow-[0_8px_30px_rgba(0,0,0,0.25)] px-6"
        >
          {/* LOGO */}
          <button
            onClick={() => scrollTo("Beranda")}
            className="flex items-center gap-4 text-white font-semibold cursor-pointer hover:text-indigo-400"
          >
            <img src="/LOGO.png" alt="Logo AISHY" className="h-10 w-auto" />
            <div className="w-px h-8 bg-white/30" />
            <span className="text-sm leading-tight tracking-wide">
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
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* TOGGLE MOBILE */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white"
            aria-label="Toggle Menu"
          >
            {open ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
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
