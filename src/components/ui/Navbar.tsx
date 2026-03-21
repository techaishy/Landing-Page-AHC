"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";
import Image from "next/image";


export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const pathname = usePathname();
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const navItems = [
    { label: "Beranda" },
    { label: "Tentang Kami" },
    {
      label: "Layanan",
      children: [
          "Layanan Kami",       
      "Alur Layanan",        
      "Alat yang Dikalibrasi",
      "Mitra Layanan",       
      "Wilayah Layanan",
      "Tim Kami",
      ],
    },
    { label: "Lokasi" },
    { label: "Kontak" },
    { label: "Kuesioner" },
    { label: "FAQ" },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navigateTo = (item: string) => {
    const id = item.toLowerCase().replace(/\s/g, "");

    if (item === "Tim Kami") {
      router.push("/team");
      setOpen(false);
      return;
    }

    if (item === "FAQ") {
      router.push("/faq");
      setOpen(false);
      return;
    }

    if (item === "Alat yang Dikalibrasi") {
      router.push("/equipment");
      setOpen(false);
      return;
    }

    if (item === "Kuesioner") {
      router.push("/kuesioner");
      setOpen(false);
      return;
    }

    if (pathname !== "/") {
      router.push(`/#${id}`);
    } else {
      if (id === "beranda") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.history.replaceState(null, "", "#beranda");
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
window.history.replaceState(null, "", `#${id}`);
      }
    }

    setOpen(false);
    setActiveDropdown(null);
    setMobileDropdown(null);
  };

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-4 left-0 right-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative">
        <div
          className="h-14 sm:h-16 flex items-center justify-between rounded-2xl
          bg-white/5 backdrop-blur-xl border border-white/10
          shadow-[0_8px_30px_rgba(0,0,0,0.25)] px-4 sm:px-6"
        >
          {/* LOGO */}
          <button
            onClick={() => navigateTo("Beranda")}
            className="flex items-center gap-4 text-white font-semibold hover:text-indigo-400/90 transition"
          >
            <Image src="/LOGO.png" alt="Logo" width={100} height={100} className="h-10 w-auto" />
            <div className="w-px h-8 bg-white/30" />
            <span className="text-sm leading-tight tracking-wide text-left">
             <h1> PT. AISHY HEALTH <br /> CALIBRATION</h1>
            </span>
          </button>

          {/* DESKTOP NAV */}
          <nav
            ref={dropdownRef}
            className="hidden md:flex items-center gap-8"
          >
            {navItems.map((item) => (
              <div key={item.label} className="relative">
                <button
                  onClick={() => {
                    if (item.children) {
                      setActiveDropdown(
                        activeDropdown === item.label ? null : item.label
                      );
                    } else {
                      navigateTo(item.label);
                    }
                  }}
                  className="flex items-center gap-1 text-sm text-gray-200 hover:text-white transition"
                >
                  {item.label}

                  {item.children && (
                    <motion.div
                      animate={{
                        rotate:
                          activeDropdown === item.label ? 90 : 0,
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </motion.div>
                  )}
                </button>

                <AnimatePresence>
                  {item.children &&
                    activeDropdown === item.label && (
                      <motion.ul
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-1/2 -translate-x-1/2
                        top-full mt-3
                        w-56
                        rounded-xl
                        bg-[#0B1120]
                        border border-slate-700
                        shadow-2xl
                        py-2 isolate
                      "
                      style={{ backgroundColor: '#0B1120' }}
                      >
                        
                        {item.children.map((child) => (
                          <li key={child} className="px-2 py-1">
                            <button
                              onClick={() => navigateTo(child)}
                              className="w-full text-left px-4 py-2 rounded-md
                              text-sm text-white
                              transition-colors duration-200
                              hover:bg-blue-500"
                            >
                              {child}
                            </button>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* MOBILE NAV */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mt-3 mx-4 sm:mx-6 rounded-2xl
            bg-black/80 backdrop-blur-xl border border-white/10
            shadow-xl px-6 py-6 space-y-5"
          >
            {navItems.map((item) => (
              <div key={item.label}>
                <button
                  onClick={() => {
                    if (item.children) {
                      setMobileDropdown(
                        mobileDropdown === item.label
                          ? null
                          : item.label
                      );
                    } else {
                      navigateTo(item.label);
                    }
                  }}
                  className="flex items-center justify-between w-full text-base text-gray-200 hover:text-white transition"
                >
                  {item.label}

                  {item.children && (
                    <motion.div
                      animate={{
                        rotate:
                          mobileDropdown === item.label ? 90 : 0,
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </motion.div>
                  )}
                </button>

                <AnimatePresence>
                  {item.children &&
                    mobileDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{
                          opacity: 1,
                          height: "auto",
                        }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-2 ml-4 space-y-2 overflow-hidden"
                      >
                        {item.children.map((child) => (
                          <button
                            key={child}
                            onClick={() => navigateTo(child)}
                            className="block w-full text-left text-sm text-gray-400 hover:text-white transition"
                          >
                            {child}
                          </button>
                        ))}
                      </motion.div>
                    )}
                </AnimatePresence>
              </div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}