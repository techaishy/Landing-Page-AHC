export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 text-center">
      <p className="text-gray-400">
        © {new Date().getFullYear()} Your Company. All rights reserved.
      </p>
    </footer>
  );
}
