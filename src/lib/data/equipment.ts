import {
  Activity,
  HeartPulse,
  Syringe,
  Zap,
  Wind,
  Monitor,
  Stethoscope,
  Thermometer,
  Gauge,
  Waves,
  Cpu,
  Microscope,
  Scale,
} from "lucide-react";

export const categories = [
  "Semua",
  "ICU & Emergency",
  "Monitoring",
  "Terapi",
  "Bedah",
  "Laboratorium",
];

export const equipments = [
  {
    icon: Syringe,
    title: "Infusion Pump",
    category: "ICU & Emergency",
    description:
      "Alat untuk mengontrol pemberian cairan infus dan obat ke pasien secara presisi dan terukur.",
  },
  {
    icon: Activity,
    title: "Syringe Pump",
    category: "ICU & Emergency",
    description:
      "Digunakan untuk mengalirkan obat dalam jumlah kecil dengan akurasi tinggi.",
  },
  {
    icon: Monitor,
    title: "Patient Monitor",
    category: "Monitoring",
    description:
      "Memantau tanda vital pasien seperti detak jantung, tekanan darah, dan saturasi oksigen.",
  },
  {
    icon: Wind,
    title: "Ventilator",
    category: "ICU & Emergency",
    description:
      "Membantu pasien bernapas dengan memberikan dukungan pernapasan mekanis.",
  },
  {
    icon: Zap,
    title: "Defibrillator",
    category: "ICU & Emergency",
    description:
      "Memberikan kejutan listrik untuk mengembalikan irama jantung yang abnormal.",
  },
  {
    icon: HeartPulse,
    title: "ECG / EKG",
    category: "Monitoring",
    description:
      "Merekam aktivitas listrik jantung untuk mendeteksi gangguan irama.",
  },
  {
    icon: Thermometer,
    title: "Infant Warmer",
    category: "ICU & Emergency",
    description:
      "Menjaga suhu tubuh bayi baru lahir tetap stabil.",
  },
  {
    icon: Gauge,
    title: "Suction Pump",
    category: "Terapi",
    description:
      "Digunakan untuk menyedot cairan atau lendir dari saluran tubuh pasien.",
  },
  {
    icon: Waves,
    title: "Nebulizer",
    category: "Terapi",
    description:
      "Mengubah obat cair menjadi uap untuk terapi pernapasan.",
  },
  {
    icon: Cpu,
    title: "Electrosurgery Unit (ESU)",
    category: "Bedah",
    description:
      "Digunakan dalam prosedur bedah untuk memotong atau mengkoagulasi jaringan.",
  },
  {
    icon: Microscope,
    title: "Alat Laboratorium",
    category: "Laboratorium",
    description:
      "Peralatan analisis dan pengujian sampel medis di laboratorium.",
  },
  {
    icon: Stethoscope,
    title: "Tensimeter Digital",
    category: "Monitoring",
    description:
      "Mengukur tekanan darah pasien secara otomatis.",
  },
  {
    icon: Scale,
    title: "Timbangan Digital",
    category: "Monitoring",
    description:
      "Mengukur berat badan pasien dengan tampilan digital presisi.",
  },
  {
    icon: Scale,
    title: "Timbangan Manual",
    category: "Monitoring",
    description:
      "Timbangan mekanik untuk mengukur berat badan secara manual.",
  },
];