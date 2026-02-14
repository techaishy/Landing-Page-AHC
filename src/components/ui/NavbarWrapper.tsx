"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

export default function NavbarWrapper() {
  const pathname = usePathname();

  if (pathname === "/terima-kasih" || pathname === "/kuesioner" || pathname.startsWith("/studio")) {
    return null;
  }

  return <Navbar />;
}
