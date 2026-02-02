export default function Footer() {
  return (
    <footer className="bg-[#05070f] border-t border-white/5 py-10 text-center">
      <p className="text-slate-500 text-sm">
        © {new Date().getFullYear()} Your Company. All rights reserved.
      </p>
    </footer>
  );
}
