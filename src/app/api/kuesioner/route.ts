export const runtime = "nodejs";

import nodemailer from "nodemailer";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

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

const scaleLabel = (v: number) => {
  switch (v) {
    case 1: return "Sangat Tidak Puas";
    case 2: return "Tidak Puas";
    case 3: return "Cukup Puas";
    case 4: return "Puas";
    case 5: return "Sangat Puas";
    default: return "-";
  }
};

export async function POST(req: Request) {
  const data = await req.json();

  const pdfDoc = await PDFDocument.create();
  let page = pdfDoc.addPage([595, 842]);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  let y = 800;

  const draw = (
    text: string,
    size = 11,
    indent = 0,
    bold = false
  ) => {
    if (y < 60) {
      page = pdfDoc.addPage([595, 842]);
      y = 800;
    }

    page.drawText(text, {
      x: 50 + indent,
      y,
      size,
      font,
      color: bold ? rgb(0, 0, 0) : rgb(0.2, 0.2, 0.2),
    });

    y -= size + 6;
  };

  const tanggal = new Date().toLocaleDateString("id-ID");
  const docId = `KSN-${Date.now()}`;

  draw("KUESIONER SURVEI KEPUASAN PELANGGAN", 16, 0, true);
  draw("PT. AISHY HEALTH CALIBRATION", 12);
  draw(`Tanggal : ${tanggal}`);
  draw(`No Dokumen : ${docId}`);
  y -= 15;

  draw(`Nama Responden : ${data.nama || "-"}`);
  draw(`Instansi       : ${data.instansi || "-"}`);
  draw(`Email          : ${data.email || "-"}`);
  y -= 20;

  let totalScore = 0;
  let totalQuestion = 0;

  questions.forEach((section, i) => {
    draw(`${i + 1}. ${section.title}`, 12, 0, true);

    section.items.forEach((item) => {
      const nilai = data.answers?.[section.title]?.[item];

      if (nilai) {
        totalScore += Number(nilai);
        totalQuestion++;
      }

      draw(`${item}`, 11, 15);
      draw(
        `Nilai : ${nilai || "-"} ${
          nilai ? `(${scaleLabel(Number(nilai))})` : ""
        }`,
        11,
        30
      );
    });

    y -= 10;
  });

  const rataRata =
    totalQuestion > 0 ? (totalScore / totalQuestion).toFixed(2) : "0";

  let kategori = "-";
  const avg = Number(rataRata);

  if (avg >= 4.5) kategori = "Sangat Puas";
  else if (avg >= 3.5) kategori = "Puas";
  else if (avg >= 2.5) kategori = "Cukup Puas";
  else if (avg >= 1.5) kategori = "Tidak Puas";
  else kategori = "Sangat Tidak Puas";

  y -= 10;
  draw("RINGKASAN HASIL", 13, 0, true);
  draw(`Total Skor   : ${totalScore}`);
  draw(`Rata-rata    : ${rataRata} / 5`);
  draw(`Kategori     : ${kategori}`);
  y -= 20;

  draw("Saran / Masukan", 12, 0, true);
  draw(data.saran || "-", 11, 15);
  y -= 20;

  draw(
    "Dokumen ini dihasilkan otomatis oleh Sistem Survei PT. Aishy Health Calibration.",
    9,
    0
  );

  const pdfBytes = await pdfDoc.save();
  const pdfBuffer = Buffer.from(pdfBytes);

  await transporter.sendMail({
    from: `"Kuesioner AHC" <${process.env.EMAIL_USER}>`,
    to: "alamalfarizi3@gmail.com", 
    replyTo: data.email, 
    subject: `Kuesioner Baru - ${data.nama}`,
    text: `Kuesioner baru telah diterima.\n\nTotal Skor: ${totalScore}\nRata-rata: ${rataRata}\nKategori: ${kategori}`,
    attachments: [
      {
        filename: `kuesioner-${docId}.pdf`,
        content: pdfBuffer,
        contentType: "application/pdf",
      },
    ],
  });

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
  });
}
