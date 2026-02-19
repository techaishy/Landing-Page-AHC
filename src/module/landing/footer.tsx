"use client";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = ["Beranda", "Tentang Kami", "Layanan", "Kontak", "Kuesioner"];

  const scrollTo = (item: string) => {
    const id = item.toLowerCase().replace(/\s/g, "");

    // ROUTE KHUSUS
    if (item === "Kuesioner") {
      router.push("/kuesioner");
      return;
    }

    // JIKA BUKAN DI LANDING PAGE
    if (pathname !== "/") {
      router.push(id === "beranda" ? "/" : `/#${id}`);
      return;
    }

    // SUDAH DI LANDING PAGE
    window.history.pushState(null, "", id === "beranda" ? "/" : `#${id}`);

    if (id === "beranda") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative mt-0 bg-[#05070f] border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">

        {/* TOP */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* COMPANY */}
          <div>
            <button
              onClick={() => scrollTo("Beranda")}
              className="text-xl font-semibold text-white hover:text-indigo-400 transition"
            >
              PT. Aishy Health Calibration
            </button>

            <p className="mt-4 text-gray-400 leading-relaxed text-sm">
              Perusahaan jasa kalibrasi alat kesehatan yang berkomitmen
              menghadirkan layanan profesional, akurat, dan terpercaya
              sesuai standar mutu nasional dan internasional.
            </p>
          </div>

          {/* NAVIGATION */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navigasi</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              {navItems.map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollTo(item)}
                    className="hover:text-white transition"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-white font-semibold mb-4">Kontak</h4>
            <ul className="space-y-3 text-gray-400 text-sm leading-relaxed">
              <li>
                Email:{" "}
                <a
                  href="mailto:calibrationaishy@gmail.com"
                  className="hover:text-white"
                >
                  calibrationaishy@gmail.com
                </a>
              </li>
              <li>Telp: 0811 683 4151 – 0822 6701 6423</li>
              <li>
                Alamat: Kajhu, Kec. Baitussalam, Kabupaten Aceh Besar, Aceh
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="mt-10 pt-5 border-t border-white/10 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} PT. Aishy Health Calibration. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
