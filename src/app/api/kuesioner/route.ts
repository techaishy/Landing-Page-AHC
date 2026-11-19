export const runtime = "nodejs";

import nodemailer, { Transporter } from "nodemailer";
import { PDFDocument, PDFFont, PDFPage, StandardFonts, rgb } from "pdf-lib";

/* ===================== DATA PERTANYAAN ===================== */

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

/* ===================== KONSTANTA ===================== */

const DEFAULT_RECIPIENT = "ksnahc@gmail.com";
const PAGE_WIDTH = 595;
const PAGE_HEIGHT = 842;
const MARGIN_X = 50;
const MARGIN_BOTTOM = 60;
const START_Y = 800;

const MAX_NAMA = 100;
const MAX_INSTANSI = 150;
const MAX_EMAIL = 120;
const MAX_SARAN = 2000;

/* ===================== HELPER ===================== */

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

const kategoriDariRataRata = (avg: number) => {
  if (avg >= 4.5) return "Sangat Puas";
  if (avg >= 3.5) return "Puas";
  if (avg >= 2.5) return "Cukup Puas";
  if (avg >= 1.5) return "Tidak Puas";
  return "Sangat Tidak Puas";
};

// Helvetica standar hanya mendukung WinAnsi: buang baris baru, emoji, dll.
const safeText = (value: unknown, maxLength = 500) =>
  String(value ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, "?")
    .replace(/\s{2,}/g, " ")
    .trim()
    .slice(0, maxLength);

const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// Nilai hanya sah kalau bilangan bulat 1-5
const parseNilai = (value: unknown): number | null => {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= 5 ? n : null;
};

// Bungkus teks agar tidak keluar halaman, termasuk kata yang sangat panjang
const wrapText = (
  text: string,
  font: PDFFont,
  size: number,
  maxWidth: number
) => {
  const lines: string[] = [];
  let current = "";

  const pushLongWord = (word: string) => {
    let chunk = "";
    for (const ch of word) {
      if (font.widthOfTextAtSize(chunk + ch, size) > maxWidth) {
        lines.push(chunk);
        chunk = ch;
      } else {
        chunk += ch;
      }
    }
    return chunk;
  };

  for (const word of text.split(" ")) {
    const test = current ? `${current} ${word}` : word;

    if (font.widthOfTextAtSize(test, size) <= maxWidth) {
      current = test;
      continue;
    }

    if (current) lines.push(current);

    current =
      font.widthOfTextAtSize(word, size) > maxWidth
        ? pushLongWord(word)
        : word;
  }

  if (current) lines.push(current);
  return lines.length ? lines : [""];
};

/* ===================== TRANSPORTER ===================== */

let cachedTransporter: Transporter | null = null;
let cachedFrom = "";

function getTransporter() {
  if (cachedTransporter) {
    return { transporter: cachedTransporter, from: cachedFrom };
  }

  // Mendukung dua gaya env: SMTP_* atau EMAIL_USER/EMAIL_PASS
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || 587);
  const user = (process.env.SMTP_USER || process.env.EMAIL_USER)?.trim();
  const pass = (process.env.SMTP_PASS || process.env.EMAIL_PASS)?.replace(
    /\s+/g,
    ""
  );
  const from = (process.env.MAIL_FROM || user)?.trim();

  if (!user || !pass || !from) {
    throw new Error("ENV_EMAIL_MISSING");
  }

  cachedTransporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
  cachedFrom = from;

  return { transporter: cachedTransporter, from: cachedFrom };
}

/* ===================== HANDLER ===================== */

export async function POST(req: Request) {
  try {
    /* ---------- 1. Baca & validasi input ---------- */
    let body: any;
    try {
      body = await req.json();
    } catch {
      return Response.json(
        { success: false, message: "Format data tidak valid" },
        { status: 400 }
      );
    }

    const nama = safeText(body?.nama, MAX_NAMA);
    const instansi = safeText(body?.instansi, MAX_INSTANSI);
    const email = safeText(body?.email, MAX_EMAIL);
    const saran = safeText(body?.saran, MAX_SARAN);

    if (!nama) {
      return Response.json(
        { success: false, message: "Nama responden wajib diisi" },
        { status: 400 }
      );
    }

    if (email && !isValidEmail(email)) {
      return Response.json(
        { success: false, message: "Format email tidak valid" },
        { status: 400 }
      );
    }

    /* ---------- 2. Siapkan PDF ---------- */
    const pdfDoc = await PDFDocument.create();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    let page: PDFPage = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    let y = START_Y;

    const draw = (text: string, size = 11, indent = 0, bold = false) => {
      const f = bold ? fontBold : font;
      const maxWidth = PAGE_WIDTH - MARGIN_X * 2 - indent;
      const lines = wrapText(safeText(text, 3000), f, size, maxWidth);

      for (const line of lines) {
        if (y < MARGIN_BOTTOM) {
          page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
          y = START_Y;
        }

        page.drawText(line, {
          x: MARGIN_X + indent,
          y,
          size,
          font: f,
          color: bold ? rgb(0, 0, 0) : rgb(0.2, 0.2, 0.2),
        });

        y -= size + 6;
      }
    };

    const tanggal = new Date().toLocaleDateString("id-ID", {
      timeZone: "Asia/Jakarta",
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    const docId = `KSN-${Date.now()}`;

    draw("KUESIONER SURVEI KEPUASAN PELANGGAN", 16, 0, true);
    draw("PT. AISHY HEALTH CALIBRATION", 12);
    draw(`Tanggal : ${tanggal}`);
    draw(`No Dokumen : ${docId}`);
    y -= 15;

    draw(`Nama Responden : ${nama}`);
    draw(`Instansi : ${instansi || "-"}`);
    draw(`Email : ${email || "-"}`);
    y -= 20;

    /* ---------- 3. Isi jawaban & hitung skor ---------- */
    let totalScore = 0;
    let totalQuestion = 0;

    questions.forEach((section, i) => {
      draw(`${i + 1}. ${section.title}`, 12, 0, true);

      section.items.forEach((item) => {
        const nilai = parseNilai(body?.answers?.[section.title]?.[item]);

        if (nilai !== null) {
          totalScore += nilai;
          totalQuestion++;
        }

        draw(item, 11, 15);
        draw(
          nilai !== null
            ? `Nilai : ${nilai} (${scaleLabel(nilai)})`
            : "Nilai : -",
          11,
          30
        );
      });

      y -= 10;
    });

    const avg = totalQuestion > 0 ? totalScore / totalQuestion : 0;
    const rataRata = avg.toFixed(2);
    const kategori = totalQuestion > 0 ? kategoriDariRataRata(avg) : "-";

    y -= 10;
    draw("RINGKASAN HASIL", 13, 0, true);
    draw(`Jumlah pertanyaan terjawab : ${totalQuestion}`);
    draw(`Total Skor : ${totalScore}`);
    draw(`Rata-rata : ${rataRata} / 5`);
    draw(`Kategori : ${kategori}`);
    y -= 20;

    draw("Saran / Masukan", 12, 0, true);
    draw(saran || "-", 11, 15);
    y -= 20;

    draw(
      "Dokumen ini dihasilkan otomatis oleh Sistem Survei PT. Aishy Health Calibration.",
      9
    );

    // Nomor halaman
    const pages = pdfDoc.getPages();
    pages.forEach((p, idx) => {
      p.drawText(`Halaman ${idx + 1} dari ${pages.length}`, {
        x: PAGE_WIDTH - MARGIN_X - 80,
        y: 30,
        size: 9,
        font,
        color: rgb(0.45, 0.45, 0.45),
      });
    });

    const pdfBuffer = Buffer.from(await pdfDoc.save());

    /* ---------- 4. Kirim email ---------- */
    const { transporter, from } = getTransporter();
    const recipient = process.env.MAIL_TO?.trim() || DEFAULT_RECIPIENT;

    const info = await transporter.sendMail({
      from: `"Kuesioner AHC" <${from}>`,
      to: recipient,
      replyTo: email || undefined,
      subject: `Kuesioner Baru - ${nama}`,
      text:
        `Kuesioner baru telah diterima.\n\n` +
        `Nama: ${nama}\n` +
        `Instansi: ${instansi || "-"}\n` +
        `Total Skor: ${totalScore}\n` +
        `Rata-rata: ${rataRata}\n` +
        `Kategori: ${kategori}`,
      attachments: [
        {
          filename: `kuesioner-${docId}.pdf`,
          content: pdfBuffer,
          contentType: "application/pdf",
        },
      ],
    });

    if (!info.accepted || info.accepted.length === 0) {
      console.error("[KUESIONER] Email ditolak server:", info.rejected);
      return Response.json(
        { success: false, message: "Gagal mengirim kuesioner" },
        { status: 502 }
      );
    }

    console.log(`[KUESIONER] Terkirim ${docId} -> ${info.accepted.join(", ")}`);

    return Response.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error("ERROR API KUESIONER:", error);

    let message = "Gagal mengirim kuesioner";

    if (error?.message === "ENV_EMAIL_MISSING") {
      message = "Konfigurasi email server belum lengkap";
    } else if (error?.code === "EAUTH") {
      message = "Gagal login ke server email. Hubungi administrator.";
    }

    return Response.json({ success: false, message }, { status: 500 });
  }
}