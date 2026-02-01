"use client";
import { motion } from "framer-motion";

const services = [
  { title: "Software Development", desc: "Pengembangan aplikasi modern dan scalable." },
  { title: "IT Consulting", desc: "Pendampingan teknis untuk meningkatkan efisiensi perusahaan." },
  { title: "Cloud Integration", desc: "Integrasi sistem ke cloud dengan keamanan tinggi." },
];

export default function Services() {
  return (
    <section className="py-20 bg-gray-50 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 text-center">Layanan Kami</h2>

        <div className="grid md:grid-cols-3 gap-10 mt-12">
          {services.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true, amount: 0.4 }}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
              <p className="text-gray-600 mt-3">{item.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
