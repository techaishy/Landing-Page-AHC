"use client";

import Link from "next/link";

export default function TerimaKasihPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-900 via-slate-900 to-black p-6">
      <div className="bg-white shadow-xl rounded-2xl p-10 text-center max-w-lg w-full animate-fadeIn">

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 flex items-center justify-center rounded-full bg-blue-100 animate-pulse">
            <svg
              className="w-10 h-10 text-blue-600"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-blue-700 mb-4">
          Terima Kasih 
        </h1>

        {/* Description */}
        <p className="text-gray-600 mb-8">
          Kuesioner Anda telah berhasil dikirim.
          Masukan Anda sangat berarti bagi PT. Aishy Health Calibration.
        </p>

        {/* Button */}
        <Link
          href="/"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-medium transition-all duration-300 hover:bg-blue-700 hover:scale-105"
        >
          Kembali ke Landing Page
        </Link>
      </div>
    </div>
  );
}
