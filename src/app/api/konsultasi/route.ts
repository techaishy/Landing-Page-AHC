import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { nama, perusahaan, whatsapp, email, alat, jumlah, pesan } = body;

    /* ================= GENERATE PDF ================= */
   const pdfDoc = await PDFDocument.create();
const page = pdfDoc.addPage([595, 842]); // A4 size

const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

const { width, height } = page.getSize();

let y = height - 60;

/* ===== HEADER ===== */
page.drawText("PT AISHY HEALTH CALIBRATION", {
  x: 50,
  y,
  size: 14,
  font: boldFont,
});

y -= 20;

page.drawText("FORMULIR PERMINTAAN KONSULTASI", {
  x: 50,
  y,
  size: 16,
  font: boldFont,
});

y -= 25;

page.drawLine({
  start: { x: 50, y },
  end: { x: width - 50, y },
  thickness: 1,
});

y -= 25;

/* ===== NOMOR & TANGGAL ===== */
const today = new Date();
const tanggal = today.toLocaleDateString("id-ID");

page.drawText(`Tanggal : ${tanggal}`, {
  x: 50,
  y,
  size: 11,
  font,
});

y -= 30;

/* ===== SECTION DATA PEMOHON ===== */
page.drawText("DATA PEMOHON", {
  x: 50,
  y,
  size: 12,
  font: boldFont,
});

y -= 15;

page.drawLine({
  start: { x: 50, y },
  end: { x: width - 50, y },
  thickness: 0.5,
});

y -= 25;

const drawRow = (label: string, value: string) => {
  page.drawText(label, {
    x: 60,
    y,
    size: 11,
    font: boldFont,
  });

  page.drawText(value || "-", {
    x: 200,
    y,
    size: 11,
    font,
  });

  y -= 20;
};

drawRow("Nama", nama);
drawRow("Perusahaan", perusahaan);
drawRow("No. WhatsApp", whatsapp);
drawRow("Email", email);

y -= 10;

/* ===== SECTION DETAIL ===== */
page.drawText("DETAIL KEBUTUHAN", {
  x: 50,
  y,
  size: 12,
  font: boldFont,
});

y -= 15;

page.drawLine({
  start: { x: 50, y },
  end: { x: width - 50, y },
  thickness: 0.5,
});

y -= 25;

drawRow("Jenis Alat", alat);
drawRow("Jumlah Unit", jumlah);
drawRow("Kebutuhan", pesan);

y -= 40;

/* ===== FOOTER ===== */
page.drawLine({
  start: { x: 50, y },
  end: { x: width - 50, y },
  thickness: 0.5,
});

y -= 20;

page.drawText(
  "Dokumen ini dibuat secara otomatis oleh sistem PT Aishy Health Calibration.",
  {
    x: 50,
    y,
    size: 9,
    font,
  }
);


    /* ================= EMAIL ================= */
    const pdfBytes = await pdfDoc.save();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Website Konsultasi" <${process.env.EMAIL_USER}>`,
      to: "ksnahc@gmail.com",
      subject: `Konsultasi Baru - ${nama}`,
      text: "Terlampir formulir konsultasi dalam bentuk PDF.",
      attachments: [
        {
          filename: `Konsultasi-${nama}.pdf`,
          content: Buffer.from(pdfBytes),
          contentType: "application/pdf",
        },
      ],
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan" },
      { status: 500 }
    );
  }
}
