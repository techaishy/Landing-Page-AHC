"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";


const scaleOptions = [
  { value: 1, label: "1" },
  { value: 2, label: "2" },
  { value: 3, label: "3" },
  { value: 4, label: "4" },
  { value: 5, label: "5" },
];

const questions = [
  {
    title: "Kemudahan dan Proses Layanan",
    items: [
      "Kemudahan memperoleh informasi layanan kalibrasi",
      "Kemudahan proses administrasi dan pemesanan",
    ],
  },
  {
    title: "Ketepatan Waktu dan Keandalan",
    items: [
      "Ketepatan waktu penyelesaian kalibrasi",
      "Kesesuaian waktu layanan dengan yang dijanjikan",
      "Keandalan hasil kalibrasi yang diberikan",
    ],
  },
  {
    title: "Kompetensi dan Profesionalisme Personel",
    items: [
      "Kompetensi teknis personel laboratorium",
      "Sikap profesional dan ramah personel",
      "Kemampuan personel dalam menjelaskan hasil kalibrasi",
    ],
  },
  {
    title: "Sertifikat dan Hasil Kalibrasi",
    items: [
      "Kejelasan isi sertifikat kalibrasi",
      "Kelengkapan informasi pada sertifikat kalibrasi",
    ],
  },
  {
    title: "Ketidakberpihakan dan Kerahasiaan",
    items: [
      "Laboratorium memberikan layanan secara objektif dan tidak berpihak",
      "Kerahasiaan data dan informasi pelanggan terjaga",
    ],
  },
  {
    title: "Penanganan Keluhan dan Kepuasan Umum",
    items: [
      "Kemudahan penyampaian keluhan atau umpan balik",
      "Tanggapan laboratorium terhadap keluhan",
      "Kepuasan secara keseluruhan terhadap layanan laboratorium",
    ],
  },
];

export default function KuesionerPage() {
  const [formData, setFormData] = useState<any>({});
    const router = useRouter();

  const handleChange = (key: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [key]: value,
    }));
  };

 const handleSubmit = async (e: any) => {
  e.preventDefault();

    const payload = {
    ...formData,
    questions, 
  };

  const res = await fetch("/api/kuesioner", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (res.ok) {
    router.replace("/terima-kasih");
  } else {
    alert("Gagal mengirim kuesioner");
  }
};

return (
  <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-blue-100 py-12 px-4">
    <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8 md:p-12">

      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-blue-700">
          Kuesioner Survei Kepuasan Pelanggan
        </h1>
        <p className="text-gray-500 mt-2">
          PT. Aishy Health Calibration
        </p>
      </div>

      {/* Skala */}
      <div className="mb-8 bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-gray-600">
        <p className="font-medium text-blue-700 mb-2">Skala Penilaian:</p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          <p>1 = Sangat Tidak Puas</p>
          <p>2 = Tidak Puas</p>
          <p>3 = Cukup Puas</p>
          <p>4 = Puas</p>
          <p>5 = Sangat Puas</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">

        {/* Informasi Umum */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-blue-700 border-b pb-2">
            Informasi Umum
          </h2>

          <input
            type="text"
            placeholder="Nama Responden"
            className="w-full border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 p-3 rounded-lg transition"
            onChange={(e) => handleChange("nama", e.target.value)}
          />

          <input
            type="text"
            placeholder="Instansi"
            className="w-full border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 p-3 rounded-lg transition"
            onChange={(e) => handleChange("instansi", e.target.value)}
          />

           <input
            type="text"
            placeholder="Email"
            className="w-full border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 p-3 rounded-lg transition"
            onChange={(e) => handleChange("email", e.target.value)}
          />

        </div>

        {/* Pertanyaan */}
        {questions.map((section, sectionIndex) => (
          <div key={sectionIndex} className="space-y-6">
            <h2 className="text-lg font-semibold text-blue-700 border-b pb-2">
              {section.title}
            </h2>

            {section.items.map((question, qIndex) => {
              const key = `${sectionIndex}-${qIndex}`;

              return (
                <div
                  key={key}
                  className="bg-gray-50 border border-gray-200 rounded-xl p-6 space-y-4"
                >
                  <p className="font-medium text-gray-700">{question}</p>

                  <div className="flex flex-wrap gap-6">
                    {scaleOptions.map((option) => (
                      <label
                        key={option.value}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name={key}
                          value={option.value}
                          className="accent-blue-600 w-4 h-4"
                          checked={
                            formData.answers?.[section.title]?.[question] ===
                            option.value
                          }
                          onChange={() =>
                            handleChange("answers", {
                              ...(formData.answers || {}),
                              [section.title]: {
                                ...(formData.answers?.[section.title] || {}),
                                [question]: option.value,
                              },
                            })
                          }
                        />
                        <span className="text-gray-600">
                          {option.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ))}

        {/* Saran */}
        <div>
          <h2 className="text-lg font-semibold text-blue-700 border-b pb-2 mb-4">
            Saran / Masukan
          </h2>

          <textarea
            className="w-full border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 p-3 rounded-lg transition"
            rows={4}
            onChange={(e) => handleChange("saran", e.target.value)}
          />
        </div>

        {/* Button */}
        <div className="text-center pt-4">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 hover:scale-105 text-white px-10 py-3 rounded-xl font-medium shadow-md"
          >
            Kirim Kuesioner
          </button>
        </div>
      </form>
    </div>
  </div>
);
}
