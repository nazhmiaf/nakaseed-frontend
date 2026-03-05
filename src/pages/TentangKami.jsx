  import React from "react";
  import Footer from "../components/Footer";
  import ChatWindow from "../components/ChatWindow";

  function TentangKami() {
    return (
      <>
        <main className="w-full font-sans">
          {/* HERO / SIAPA KAMI */}
          <section className="relative bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 py-24 px-6">
            <div className="max-w-5xl mx-auto text-center text-white">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
                Tentang Kami
              </h1>
              <p className="text-lg md:text-xl text-green-100 max-w-3xl mx-auto leading-relaxed">
                Mengenal lebih dekat Nakaseed dan komitmen kami dalam menghadirkan benih
                hortikultura berkualitas untuk petani Indonesia.
              </p>
            </div>
          </section>

          {/* SIAPA KAMI */}
          <section className="py-20 px-6 bg-white">
            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900">Siapa Kami?</h2>
                <p className="text-slate-600 leading-relaxed">
                  Nakaseed adalah merek benih sayuran yang diproduksi dan dikemas oleh
                  <strong> PT CV. Tiga Permata Agri Lestari</strong>. Produk kami telah dipasarkan ke
                  seluruh Indonesia untuk memenuhi kebutuhan benih nasional yang bermutu
                  dan berkualitas dengan harga terjangkau.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Pabrik pengolahan kami berbasis di Kota Bogor dengan mitra produksi yang
                  tersebar di berbagai wilayah Pulau Jawa. Setiap proses melewati quality
                  control berstandar tinggi demi menjaga mutu terbaik.
                </p>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-2xl p-8 shadow-lg">
                <h3 className="text-xl font-semibold text-green-700 mb-4">Fokus Kami</h3>
                <ul className="space-y-3 text-slate-700">
                  <li>🌱 Benih hortikultura berkualitas tinggi</li>
                  <li>🔬 Proses quality control ketat</li>
                  <li>🚜 Mendukung produktivitas petani</li>
                  <li>📦 Pengemasan modern & aman</li>
                </ul>
              </div>
            </div>
          </section>

          {/* TENTANG PERUSAHAAN */}
          <section className="py-20 px-6 bg-gray-50">
            <div className="max-w-4xl mx-auto text-center space-y-10">
              <h2 className="text-3xl font-bold text-slate-900">Tentang Perusahaan</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                PT Adro Tetap Berjaya Sejahtera merupakan perusahaan benih sayuran di
                Indonesia yang telah berdiri lebih dari satu dekade. Kami berkomitmen
                untuk terus mengabdi kepada petani melalui produk benih dengan kemurnian
                dan daya kecambah tinggi.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Dalam menjalankan bisnis, kami menerapkan prinsip tanggung jawab dan
                keberlanjutan. Hal ini dibuktikan dengan penerapan sistem manajemen mutu
                berstandar internasional.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mt-12">
                <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition">
                  <h3 className="text-xl font-semibold mb-3">Visi</h3>
                  <p className="text-slate-600">
                    Menjadi perusahaan benih hortikultura terpercaya yang mendukung
                    kemandirian pertanian Indonesia.
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition">
                  <h3 className="text-xl font-semibold mb-3">Sertifikasi</h3>
                  <p className="text-slate-600">
                    Telah memenuhi standar mutu <strong>ISO 9001:2015</strong> sebagai
                    bukti komitmen kami terhadap kualitas dan kepuasan pelanggan.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>

        <ChatWindow />
        <Footer />
      </>
    );
  }

  export default TentangKami;