import React from "react";
import HomeBg from "../assets/homepg.jpeg";
import PerksCarousel from "../components/PerksCarousel";
import Footer from "../components/Footer";
import ChatWindow from "../components/ChatWindow";

function HomePage() {
  return (
    <main className="font-sans">
      {/* HERO SECTION */}
      <section
        className="relative h-[75vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${HomeBg})` }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

        <div className="relative z-10 text-center px-6 max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight drop-shadow-lg">
            nakaseed
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-200 leading-relaxed">
            Solusi utama untuk kebutuhan pakan berkualitas dengan standar tinggi dan
            distribusi terpercaya.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <a
              href="#features"
              className="px-8 py-3 rounded-full bg-green-600 text-white font-semibold shadow-lg hover:bg-green-700 hover:scale-105 transition"
            >
              Pelajari Lebih Lanjut
            </a>
            <a
              href="/produk"
              className="px-8 py-3 rounded-full bg-white/20 backdrop-blur text-white font-semibold border border-white/30 hover:bg-white/30 transition"
            >
              Lihat Produk
            </a>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="container mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
          Mengapa Memilih Kami?
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {[{
            title: "Kualitas Terbaik",
            desc: "Produk diproses dengan standar mutu tinggi untuk hasil maksimal.",
          },{
            title: "Harga Kompetitif",
            desc: "Solusi hemat untuk kebutuhan proyek kecil hingga skala besar.",
          },{
            title: "Distribusi Nasional",
            desc: "Jaringan distributor luas di seluruh Indonesia.",
          }].map((item, i) => (
            <div
              key={i}
              className="group bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition"
            >
              <div className="w-12 h-12 mb-4 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-lg">
                {i + 1}
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-green-600 transition">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CHAT ASSISTANT */}
      <ChatWindow />

      {/* PERKS */}
      <PerksCarousel />

      {/* FOOTER */}
      <Footer />
    </main>
  );
}

export default HomePage;
